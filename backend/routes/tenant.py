from fastapi import APIRouter, Depends

from dependencies.auth_dependency import require_role

from models.tenant import (
    TenantProfileCreate,
    TenantProfileUpdate
)

from services.tenant_service import (
    create_profile,
    get_profile,
    update_profile
)

router = APIRouter()


@router.post("/profile")
def create(
    profile: TenantProfileCreate,
    current_user=Depends(require_role("tenant"))
):
    return create_profile(
        profile,
        current_user
    )


@router.get("/profile")
def get(
    current_user=Depends(require_role("tenant"))
):
    return get_profile(
        current_user
    )


@router.put("/profile")
def update(
    profile: TenantProfileUpdate,
    current_user=Depends(require_role("tenant"))
):
    return update_profile(
        profile,
        current_user
    )