from pydantic import BaseModel, Field


class StudentFeatures(BaseModel):
    cgpa: float = Field(..., ge=0, le=10)
    internships: int = Field(0, ge=0)
    projects: int = Field(0, ge=0)
    aptitude_score: float = Field(..., ge=0, le=100)
    communication_score: float = Field(..., ge=0, le=100)
    backlogs: int = Field(0, ge=0)


class PlacementRequest(StudentFeatures):
    pass


class PlacementResponse(BaseModel):
    placed: bool
    probability: float
    model: str


class SalaryRequest(StudentFeatures):
    pass


class SalaryResponse(BaseModel):
    expected_salary_lpa: float
    model: str
