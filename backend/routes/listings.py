##routes part

from fastapi import APIRouter,Depends

from dependencies.auth_dependency import(
    get_current_user,
    require_role
)
from models.listing import(
    ListingCreate,
    ListingUpdate,
)

from services.listing_service import(
    create_listing,
    delete_listing,
    get_all_listings,
    get_listing,
    mark_listing_filled,
    update_listing,
)

router=APIRouter()

@router.post("/")
def add_listing(
    listing:ListingCreate,
    current_user=Depends(require_role("owner"))

):
    return create_listing(
        listing,current_user
    )

@router.get("/")
def all_listings():
    return get_all_listings()

@router.get("/{listing_id}")
def single_listing(listing_id:str):
    return get_listing(listing_id)

@router.put("/{listing_id}")
def edit_listing(
    listing_id:str,
    listing:ListingUpdate,
    current_user=Depends(require_role("owner"))
):
    return update_listing(
        listing_id,
        listing,
        current_user
    )

@router.delete("/{listing_id}")
def remove_listing(
    listing_id:str,
    current_user=Depends(require_role("owner"))

):
    return delete_listing(listing_id,current_user)

@router.patch("/{listing_id}/filled")
def filled(
    listing_id:str,
    current_user=Depends(require_role("owner"))
):
    return mark_listing_filled(listing_id,current_user)