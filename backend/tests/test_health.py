from fastapi.testclient import TestClient

from app.main import app
from app.db.session import get_db


class DummyDB:
    def execute(self, query):
        return None


def test_health_endpoint():
    app.dependency_overrides[get_db] = lambda: DummyDB()
    client = TestClient(app)

    response = client.get("/api/v1/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["api"] == "ok"
    assert payload["database"] == "ok"

    app.dependency_overrides.pop(get_db, None)
