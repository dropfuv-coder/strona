from fastapi import FastAPI, APIRouter, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Dict
import uuid
from datetime import datetime, timezone

from emergentintegrations.payments.stripe.checkout import (
    StripeCheckout,
    CheckoutSessionResponse,
    CheckoutStatusResponse,
    CheckoutSessionRequest,
)
import stripe as stripe_sdk

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

STRIPE_API_KEY = os.environ.get('STRIPE_API_KEY', '')

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
)
logger = logging.getLogger(__name__)

app = FastAPI()
api_router = APIRouter(prefix="/api")


# ============== MODELS ==============

class Product(BaseModel):
    id: str = "psia-pilka-main"
    name: str = "Elektryczna piłka dla psa"
    price: float = 49.99
    old_price: float = 62.49
    currency: str = "pln"
    rating: float = 4.9
    reviews_count: int = 132847
    benefits: List[str] = [
        "Automatycznie się porusza",
        "Idealna dla aktywnych psów",
        "Bezpieczna i trwała",
        "Ładowanie USB",
    ]


class Review(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    comment: str
    rating: int = 5
    avatar: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class ReviewCreate(BaseModel):
    name: str
    comment: str
    rating: int = 5


class CheckoutRequest(BaseModel):
    quantity: int = 1
    color: Optional[str] = "orange"
    items: Optional[Dict[str, int]] = None  # e.g. {"orange": 2, "blue": 1}
    origin_url: str


class PaymentTransaction(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    amount: float
    currency: str
    quantity: int
    metadata: Dict[str, str] = {}
    payment_status: str = "pending"
    status: str = "initiated"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# Product stored in backend (security – never trust frontend price)
PRODUCT_PRICE_PLN = 49.99
PRODUCT_NAME = "Psia Piłka"


SEED_REVIEWS = [
    {"name": "Anna Kowalska", "comment": "Mój Bruno jest zachwycony! Bawi się piłką całymi godzinami, a ja mogę w końcu odpocząć.", "rating": 5, "avatar": "https://randomuser.me/api/portraits/women/44.jpg"},
    {"name": "Marek Wiśniewski", "comment": "Świetna jakość wykonania. Piłka jest naprawdę wytrzymała, nawet mój owczarek nie dał rady jej zniszczyć.", "rating": 5, "avatar": "https://randomuser.me/api/portraits/men/32.jpg"},
    {"name": "Julia Pawlak", "comment": "Ładowanie USB to strzał w dziesiątkę. Bateria trzyma długo, a zabawa jest przednia!", "rating": 5, "avatar": "https://randomuser.me/api/portraits/women/65.jpg"},
    {"name": "Tomasz Nowacki", "comment": "Idealne dla naszego labradora. Wreszcie znalazł coś, co zajmuje go na dłużej niż 5 minut.", "rating": 5, "avatar": "https://randomuser.me/api/portraits/men/77.jpg"},
    {"name": "Katarzyna Mazur", "comment": "Polecam każdemu właścicielowi aktywnego psa. Koniec z nudą w domu!", "rating": 5, "avatar": "https://randomuser.me/api/portraits/women/22.jpg"},
    {"name": "Piotr Zieliński", "comment": "Super produkt, szybka dostawa. Pies pokochał od pierwszego kontaktu.", "rating": 5, "avatar": "https://randomuser.me/api/portraits/men/45.jpg"},
    {"name": "Magdalena Lewandowska", "comment": "Moja suczka była w szoku pierwszego dnia, a drugiego dnia już biegała za piłką po całym mieszkaniu. Cudo!", "rating": 5, "avatar": "https://randomuser.me/api/portraits/women/88.jpg"},
    {"name": "Krzysztof Szymański", "comment": "Kupiłem dla mojego beagla i jest zachwycony. Warto każdej wydanej złotówki.", "rating": 5, "avatar": "https://randomuser.me/api/portraits/men/55.jpg"},
    {"name": "Aleksandra Dąbrowska", "comment": "Bardzo cicha w działaniu, co jest ogromnym plusem. Nie budzi domowników, a pies zajęty godzinami.", "rating": 5, "avatar": "https://randomuser.me/api/portraits/women/33.jpg"},
]


@app.on_event("startup")
async def seed_reviews():
    # Purge any TEST_ reviews from previous testing runs + re-seed with fresh data if empty
    await db.reviews.delete_many({"name": {"$regex": "^TEST", "$options": "i"}})
    count = await db.reviews.count_documents({})
    if count == 0:
        for r in SEED_REVIEWS:
            review = Review(**r)
            await db.reviews.insert_one(review.model_dump())
        logger.info(f"Seeded {len(SEED_REVIEWS)} reviews")


# ============== ROUTES ==============

@api_router.get("/")
async def root():
    return {"message": "Psia Piłka API"}


@api_router.get("/product", response_model=Product)
async def get_product():
    return Product()


@api_router.get("/reviews", response_model=List[Review])
async def get_reviews():
    reviews = await db.reviews.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    return reviews


@api_router.post("/reviews", response_model=Review)
async def create_review(data: ReviewCreate):
    if data.rating < 1 or data.rating > 5:
        raise HTTPException(status_code=400, detail="Ocena musi być od 1 do 5")
    review = Review(**data.model_dump())
    await db.reviews.insert_one(review.model_dump())
    return review


@api_router.post("/checkout/session")
async def create_checkout_session(payload: CheckoutRequest, request: Request):
    # Normalise cart items: prefer explicit items dict, fall back to (quantity,color)
    if payload.items and sum(payload.items.values()) > 0:
        raw_items = {k.lower(): int(v) for k, v in payload.items.items() if int(v) > 0}
    else:
        raw_items = {(payload.color or "orange").lower(): int(payload.quantity)}

    # Validate colors + clamp quantities
    cart = {c: raw_items.get(c, 0) for c in ("orange", "blue") if raw_items.get(c, 0) > 0}
    total_qty = sum(cart.values())
    if total_qty < 1 or total_qty > 50:
        raise HTTPException(status_code=400, detail="Nieprawidłowa ilość")

    # Build URLs from origin provided by frontend
    origin = payload.origin_url.rstrip('/')
    success_url = f"{origin}/success?session_id={{CHECKOUT_SESSION_ID}}"
    cancel_url = f"{origin}/"

    total_amount = round(PRODUCT_PRICE_PLN * total_qty, 2)

    host_url = str(request.base_url)
    webhook_url = f"{host_url}api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)

    # Flatten cart for Stripe metadata (values must be strings)
    metadata = {
        "product": "psia-pilka",
        "qty_total": str(total_qty),
        "qty_orange": str(cart.get("orange", 0)),
        "qty_blue": str(cart.get("blue", 0)),
    }

    checkout_request = CheckoutSessionRequest(
        amount=total_amount,
        currency="pln",
        success_url=success_url,
        cancel_url=cancel_url,
        metadata=metadata,
    )
    session: CheckoutSessionResponse = await stripe_checkout.create_checkout_session(checkout_request)

    tx = PaymentTransaction(
        session_id=session.session_id,
        amount=total_amount,
        currency="pln",
        quantity=total_qty,
        metadata=metadata,
        payment_status="pending",
        status="initiated",
    )
    await db.payment_transactions.insert_one(tx.model_dump())

    return {"url": session.url, "session_id": session.session_id}


@api_router.get("/checkout/status/{session_id}")
async def get_checkout_status(session_id: str, request: Request):
    tx = await db.payment_transactions.find_one({"session_id": session_id}, {"_id": 0})
    if not tx:
        raise HTTPException(status_code=404, detail="Transakcja nie znaleziona")

    # If already paid, do not re-process
    if tx.get("payment_status") == "paid":
        return {
            "session_id": session_id,
            "payment_status": "paid",
            "status": tx.get("status", "complete"),
            "amount_total": int(tx.get("amount", 0) * 100),
            "currency": tx.get("currency", "pln"),
        }

    # Use Stripe SDK directly to avoid emergentintegrations' strict Pydantic
    # validation of metadata (StripeObject vs dict).
    stripe_sdk.api_key = STRIPE_API_KEY
    try:
        session = stripe_sdk.checkout.Session.retrieve(session_id)
    except Exception as e:
        logger.error(f"Stripe status retrieve failed: {e}")
        # Fallback to DB-cached state so success page is resilient
        return {
            "session_id": session_id,
            "payment_status": tx.get("payment_status", "pending"),
            "status": tx.get("status", "initiated"),
            "amount_total": int(tx.get("amount", 0) * 100),
            "currency": tx.get("currency", "pln"),
        }

    payment_status = getattr(session, "payment_status", None) or "pending"
    status_str = getattr(session, "status", None) or "initiated"
    amount_total = getattr(session, "amount_total", None) or int(tx.get("amount", 0) * 100)
    currency = getattr(session, "currency", None) or tx.get("currency", "pln")

    await db.payment_transactions.update_one(
        {"session_id": session_id},
        {"$set": {"status": status_str, "payment_status": payment_status}},
    )

    return {
        "session_id": session_id,
        "payment_status": payment_status,
        "status": status_str,
        "amount_total": amount_total,
        "currency": currency,
    }


@api_router.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    body = await request.body()
    signature = request.headers.get("Stripe-Signature", "")

    host_url = str(request.base_url)
    webhook_url = f"{host_url}api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)

    try:
        webhook_response = await stripe_checkout.handle_webhook(body, signature)
    except Exception as e:
        logger.error(f"Webhook error: {e}")
        raise HTTPException(status_code=400, detail="Invalid webhook")

    if webhook_response.session_id:
        await db.payment_transactions.update_one(
            {"session_id": webhook_response.session_id},
            {"$set": {"payment_status": webhook_response.payment_status, "status": "complete"}},
        )
    return {"ok": True}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
