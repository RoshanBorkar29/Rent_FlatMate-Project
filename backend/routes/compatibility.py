from fastapi import APIRouter,Depends

from dependencies.auth_dependency import require_role

from services.compatibility_service import(
    compatibility_score
)

router=APIRouter()

@router.get("/{listing_id}")
def score(listing_id:str,
current_user=Depends(require_role("tenant"))):
    return compatibility_score(
        listing_id,current_user
    )