"""Backend API tests for Psia Piłka e-commerce app."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://smart-pet-play.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Product endpoint ----------
class TestProduct:
    def test_get_product(self, session):
        r = session.get(f"{API}/product", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data["name"] == "Psia Piłka"
        assert data["price"] == 49.99
        assert data["old_price"] == 62.49
        assert data["currency"] == "pln"
        assert isinstance(data["benefits"], list) and len(data["benefits"]) >= 3


# ---------- Reviews endpoints ----------
class TestReviews:
    def test_get_reviews_seeded(self, session):
        r = session.get(f"{API}/reviews", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) >= 6, f"Expected >=6 seeded reviews, got {len(data)}"
        first = data[0]
        for k in ("id", "name", "comment", "rating", "created_at"):
            assert k in first
        assert "_id" not in first

    def test_create_review_and_appears(self, session):
        payload = {"name": "TEST_Reviewer", "comment": "TEST_great product e2e", "rating": 4}
        r = session.post(f"{API}/reviews", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        created = r.json()
        assert created["name"] == payload["name"]
        assert created["comment"] == payload["comment"]
        assert created["rating"] == 4
        assert "id" in created and len(created["id"]) > 0

        # Verify it shows up in listing
        r2 = session.get(f"{API}/reviews", timeout=15)
        assert r2.status_code == 200
        ids = [x["id"] for x in r2.json()]
        assert created["id"] in ids

    def test_create_review_invalid_rating(self, session):
        r = session.post(f"{API}/reviews", json={"name": "x", "comment": "y", "rating": 9}, timeout=15)
        assert r.status_code == 400


# ---------- Checkout endpoints ----------
class TestCheckout:
    session_id_holder = {}

    def test_create_checkout_session(self, session):
        payload = {"quantity": 1, "origin_url": BASE_URL}
        r = session.post(f"{API}/checkout/session", json=payload, timeout=30)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "url" in data and "session_id" in data
        assert data["url"].startswith("https://checkout.stripe.com"), f"Unexpected URL: {data['url']}"
        assert isinstance(data["session_id"], str) and len(data["session_id"]) > 0
        TestCheckout.session_id_holder["sid"] = data["session_id"]

    def test_create_checkout_session_qty2(self, session):
        payload = {"quantity": 2, "origin_url": BASE_URL}
        r = session.post(f"{API}/checkout/session", json=payload, timeout=30)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["url"].startswith("https://checkout.stripe.com")

    def test_checkout_status(self, session):
        sid = TestCheckout.session_id_holder.get("sid")
        if not sid:
            pytest.skip("No session_id from prior test")
        r = session.get(f"{API}/checkout/status/{sid}", timeout=30)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["session_id"] == sid
        assert "payment_status" in data
        assert "status" in data
        assert data["currency"] == "pln"
        # For qty=1, amount_total should be 4999 cents (49.99 PLN)
        assert data.get("amount_total") == 4999, f"Expected 4999, got {data.get('amount_total')}"

    def test_checkout_invalid_quantity(self, session):
        r = session.post(f"{API}/checkout/session", json={"quantity": 0, "origin_url": BASE_URL}, timeout=15)
        assert r.status_code == 400

    def test_checkout_status_unknown(self, session):
        r = session.get(f"{API}/checkout/status/nonexistent_sess_xyz_123", timeout=15)
        assert r.status_code == 404
