from fastapi.testclient import TestClient

from app.main import app


def test_meta_endpoint():
    client = TestClient(app)
    response = client.get("/api/v1/meta")
    assert response.status_code == 200
    payload = response.json()
    assert payload["application_name"] == "Pi Pantry"
    assert payload["api_version"] == "v1"
    assert payload["schema_version"] == "0.1.0"
