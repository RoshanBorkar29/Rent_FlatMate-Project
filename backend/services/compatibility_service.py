import json
from bson import ObjectId
from fastapi import HTTPException
from database import(
    listings_collection,
    tenant_profiles_collection,
    compatibility_scores_collection,
)

from utils.llm_service import generate_compatibility


def rule_based_score(profile,listing):
    score=0
    explanation=[]

    if(profile["preferred_location"].lower()==listing["location"].lower()):
        score+=40
        explanation.append("Prefeerred Location Matches.")
    if(profile["budget_min"]<=listing["rent"]<=profile["budget_max"]):
        score+=60
        explanation.append("Rent fits your budget.")
    
    return {
        "score":score,
        "explanation":"".join(explanation),
        "method":"RULE_BASED"
    }

def compatibility_score(
    listing_id,
    current_user
):

    # Already calculated?

    existing = compatibility_scores_collection.find_one(
        {
            "tenant_id": str(current_user["_id"]),
            "listing_id": listing_id
        }
    )

    if existing:

        existing["_id"] = str(existing["_id"])

        return existing

    profile = tenant_profiles_collection.find_one(
        {
            "tenant_id": str(current_user["_id"])
        }
    )

    if not profile:

        raise HTTPException(
            status_code=404,
            detail="Create tenant profile first."
        )

    listing = listings_collection.find_one(
        {
            "_id": ObjectId(listing_id)
        }
    )

    if not listing:

        raise HTTPException(
            status_code=404,
            detail="Listing not found"
        )

    try:

        result = generate_compatibility(
            profile,
            listing
        )

        result = json.loads(result)

        result["method"] = "LLM"

    except Exception:

        result = rule_based_score(
            profile,
            listing
        )

    compatibility_scores_collection.insert_one(
        {
            "tenant_id": str(current_user["_id"]),
            "listing_id": listing_id,
            **result
        }
    )

    return result