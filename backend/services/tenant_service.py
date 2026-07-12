from datetime import datetime, timezone

from fastapi import HTTPException

from database import tenant_profiles_collection


def create_profile(profile_data, current_user):

    existing_profile = tenant_profiles_collection.find_one(
        {
            "tenant_id": str(current_user["_id"])
        }
    )

    if existing_profile:
        raise HTTPException(
            status_code=400,
            detail="Profile already exists"
        )

    profile = {
        "tenant_id": str(current_user["_id"]),
        "preferred_location": profile_data.preferred_location,
        "budget_min": profile_data.budget_min,
        "budget_max": profile_data.budget_max,
        "move_in_date": str(profile_data.move_in_date),
        "created_at": datetime.now(timezone.utc)
    }

    tenant_profiles_collection.insert_one(profile)

    return {
        "message": "Profile created successfully"
    }


def get_profile(current_user):

    profile = tenant_profiles_collection.find_one(
        {
            "tenant_id": str(current_user["_id"])
        }
    )

    if not profile:
        raise HTTPException(
            status_code=404,
            detail="Profile not found"
        )

    profile["_id"] = str(profile["_id"])

    return profile


def update_profile(profile_data, current_user):

    profile = tenant_profiles_collection.find_one(
        {
            "tenant_id": str(current_user["_id"])
        }
    )

    if not profile:
        raise HTTPException(
            status_code=404,
            detail="Profile not found"
        )

    update_data = profile_data.model_dump(exclude_none=True)

    tenant_profiles_collection.update_one(
        {
            "tenant_id": str(current_user["_id"])
        },
        {
            "$set": update_data
        }
    )

    return {
        "message": "Profile updated successfully"
    }