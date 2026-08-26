from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .schemas import PlacementRequest, PlacementResponse, SalaryRequest, SalaryResponse

app = FastAPI(
    title="Student Placement Intelligence API",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
        "http://localhost:8080",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/predict/placement", response_model=PlacementResponse)
def predict_placement(payload: PlacementRequest) -> PlacementResponse:
    score = (
        payload.cgpa / 10 * 0.35
        + payload.aptitude_score / 100 * 0.25
        + payload.communication_score / 100 * 0.20
        + min(payload.internships, 3) / 3 * 0.10
        + min(payload.projects, 5) / 5 * 0.10
        - min(payload.backlogs, 5) / 5 * 0.20
    )
    probability = max(0.0, min(1.0, round(score, 2)))
    return PlacementResponse(
        placed=probability >= 0.55,
        probability=probability,
        model="heuristic-placeholder",
    )


@app.post("/predict/salary", response_model=SalaryResponse)
def predict_salary(payload: SalaryRequest) -> SalaryResponse:
    salary = (
        2.5
        + payload.cgpa * 0.45
        + payload.internships * 0.35
        + payload.projects * 0.20
        + payload.aptitude_score * 0.015
        + payload.communication_score * 0.012
        - payload.backlogs * 0.30
    )
    return SalaryResponse(
        expected_salary_lpa=round(max(0.0, salary), 2),
        model="linear-regression-placeholder",
    )
