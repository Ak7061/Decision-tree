from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_health() -> None:
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_placement_prediction_contract() -> None:
    response = client.post(
        "/predict/placement",
        json={
            "cgpa": 8.2,
            "internships": 2,
            "projects": 3,
            "aptitude_score": 78,
            "communication_score": 82,
            "backlogs": 0,
        },
    )

    assert response.status_code == 200
    body = response.json()
    assert isinstance(body["placed"], bool)
    assert 0 <= body["probability"] <= 1
    assert body["model"]


def test_salary_prediction_contract() -> None:
    response = client.post(
        "/predict/salary",
        json={
            "cgpa": 8.2,
            "internships": 2,
            "projects": 3,
            "aptitude_score": 78,
            "communication_score": 82,
            "backlogs": 0,
        },
    )

    assert response.status_code == 200
    body = response.json()
    assert body["expected_salary_lpa"] >= 0
    assert body["model"]
