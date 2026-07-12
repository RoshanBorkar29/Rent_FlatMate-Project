from datetime import datetime, timezone

from bson import ObjectId
from fastapi import HTTPException

from database import listings_collection


def create_listing(listing_data, current_user):

    new_listing = {
        "owner_id": str(current_user["_id"]),
        "location": listing_data.location,
        "rent": listing_data.rent,
        "available_from": str(listing_data.available_from),
        "room_type": listing_data.room_type,
        "furnishing": listing_data.furnishing,
        "photos": listing_data.photos,
        "is_filled": False,
        "created_at": datetime.now(timezone.utc)
    }

    result = listings_collection.insert_one(new_listing)

    return {
        "message": "Listing created successfully",
        "listing_id": str(result.inserted_id)
    }


def get_all_listings():

    listings = list(
        listings_collection.find(
            {"is_filled": False}
        )
    )

    for listing in listings:
        listing["_id"] = str(listing["_id"])

    return listings


def get_listing(listing_id):

    listing = listings_collection.find_one(
        {"_id": ObjectId(listing_id)}
    )

    if not listing:
        raise HTTPException(
            status_code=404,
            detail="Listing not found"
        )

    listing["_id"] = str(listing["_id"])

    return listing


def update_listing(
    listing_id,
    listing_data,
    current_user
):

    listing = listings_collection.find_one(
        {"_id": ObjectId(listing_id)}
    )

    if not listing:
        raise HTTPException(
            status_code=404,
            detail="Listing not found"
        )

    if listing["owner_id"] != str(current_user["_id"]):
        raise HTTPException(
            status_code=403,
            detail="You are not the owner"
        )

    update_data = listing_data.model_dump(exclude_none=True)

    listings_collection.update_one(
        {"_id": ObjectId(listing_id)},
        {"$set": update_data}
    )

    return {
        "message": "Listing updated successfully"
    }


def delete_listing(
    listing_id,
    current_user
):

    listing = listings_collection.find_one(
        {"_id": ObjectId(listing_id)}
    )

    if not listing:
        raise HTTPException(
            status_code=404,
            detail="Listing not found"
        )

    if listing["owner_id"] != str(current_user["_id"]):
        raise HTTPException(
            status_code=403,
            detail="You are not the owner"
        )

    listings_collection.delete_one(
        {"_id": ObjectId(listing_id)}
    )

    return {
        "message": "Listing deleted successfully"
    }


def mark_listing_filled(
    listing_id,
    current_user
):

    listing = listings_collection.find_one(
        {"_id": ObjectId(listing_id)}
    )

    if not listing:
        raise HTTPException(
            status_code=404,
            detail="Listing not found"
        )

    if listing["owner_id"] != str(current_user["_id"]):
        raise HTTPException(
            status_code=403,
            detail="You are not the owner"
        )

    listings_collection.update_one(
        {"_id": ObjectId(listing_id)},
        {
            "$set": {
                "is_filled": True
            }
        }
    )

    return {
        "message": "Listing marked as filled"
    }