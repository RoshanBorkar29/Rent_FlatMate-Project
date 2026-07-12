from datetime import date

from pydantic import BaseModel, Field


class TenantProfileCreate(BaseModel):

    preferred_location: str = Field(..., min_length=3)

    budget_min: float = Field(..., gt=0)

    budget_max: float = Field(..., gt=0)

    move_in_date: date


class TenantProfileUpdate(BaseModel):

    preferred_location: str | None = None

    budget_min: float | None = None

    budget_max: float | None = None

    move_in_date: date | None = None