# Psia Piłka — Product Requirements Document

## Problem Statement (original, Polish)
Sklep jednoproduktowy „Psia Piłka" (elektryczna piłka dla psa). Minimalistyczny, czysty, nowoczesny design: białe tło, niebieski + lekki pomarańczowy akcent, układ jak strona produktu Shopify, zaokrąglone elementy, miękkie cienie, nowoczesna typografia. Pełna integracja Stripe, zdjęcia stockowe, bez panelu admina, przykładowe opinie z seedu + możliwość dodawania.

## Architecture
- **Backend**: FastAPI (`/app/backend/server.py`) + MongoDB (Motor)
- **Frontend**: React 19 + Tailwind + Shadcn UI + React Router
- **Payments**: Stripe Checkout (via emergentintegrations for session creation; stripe SDK for status polling due to Pydantic metadata bug)
- **Fonts**: Nunito (headings) + DM Sans (body)
- **Colors**: White + Blue `#2563EB` + Orange `#F97316`

## User Personas
- Właściciele aktywnych psów szukający inteligentnej zabawki
- Kupujący impulsywni — strona zoptymalizowana pod szybką konwersję

## Core Requirements (static)
- Sticky navbar z logo, nazwą i koszykiem
- Hero product: galeria + opis + rating + cena + benefity + quantity + Add to Cart
- Marquee z benefitami
- Sekcja „Dlaczego warto" (4 feature cards)
- Galeria produktu
- Sekcja opinii z możliwością dodawania
- Final CTA („Kup teraz")
- Footer (polityka, regulamin, kontakt, copyright)
- Slide-out cart (Shadcn Sheet)
- Pełne Stripe Checkout z polling statusu

## Implemented (2026-02-20 | Updated 2026-04-21 v2 Orange Redesign)
- ✅ **v2 Redesign**: Ciepła pomarańczowa paleta (orange-500/600 + stone-900). Nowa cena **49,99 zł** (było 62,49 zł, -20%).
- ✅ Nowe sekcje: **AnnouncementBar** (odliczanie HH:MM:SS z localStorage), **PromoMarquee** (ruchomy pasek między sekcjami), **PackageContents** (co w pudełku), **ComparisonTable** (porównanie vs konkurencja), **FAQSection** (akordeon 7 pytań), **StickyMobileCart** (przypięty CTA na dole na mobile).
- ✅ Usunięto: wszystkie wzmianki o gwarancji zwrotu i 30-dniowym zwrocie.
- ✅ Backend REST API: `/api/product`, `/api/reviews` (GET/POST), `/api/checkout/session` (POST), `/api/checkout/status/{id}` (GET), `/api/webhook/stripe` (POST)
- ✅ MongoDB collections: `reviews`, `payment_transactions`
- ✅ Stripe test key skonfigurowany; checkout z ceną 49,99 zł × qty (amount_total = 4999 × qty cents)
- ✅ 100% testów (backend 9/9 + frontend 22/22 flows)

## Backlog (P1/P2)
- **P1**: Email potwierdzenia zamówienia (Resend/SendGrid) + formularz adresu dostawy w Stripe
- **P1**: Webhook endpoint testing + produkcyjny klucz Stripe
- **P2**: Warianty produktu (kolory), zdjęcia 360°, sekcja FAQ, upsell „Często kupowane razem"
- **P2**: Analytics (GA4 / conversion tracking)
- **P2**: Panel admina do zamówień i opinii
- **P2**: Internacjonalizacja (EN wersja)

## Next Tasks
- Dodać stronę `/cancel` i obsługę anulowanej płatności
- Dodać moderację opinii przed publikacją
- Rozszerzyć model Order o dane kupującego (email, adres)
