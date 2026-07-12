from datetime import datetime, timezone

from fastapi import HTTPException

from database import users_collection
from utils.password import hash_password, verify_password
from utils.jwt_handler import create_access_token


def register_user(register_data):
    """
    Register a new user
    """

    # Check if email already exists
    existing_user = users_collection.find_one(
        {"email": register_data.email}
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    # Hash password
    hashed_password = hash_password(register_data.password)

    # Create user document
    new_user = {
        "name": register_data.name,
        "email": register_data.email,
        "password": hashed_password,
        "role": register_data.role,
        "created_at": datetime.now(timezone.utc)
    }

    # Insert into MongoDB
    result = users_collection.insert_one(new_user)

    return {
        "message": "User registered successfully",
        "user_id": str(result.inserted_id)
    }


def login_user(login_data):
    """
    Login user and generate JWT
    """

    # Find user by email
    existing_user = users_collection.find_one(
        {"email": login_data.email}
    )

    # User not found
    if not existing_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    # Verify password
    is_password_correct = verify_password(
        login_data.password,
        existing_user["password"]
    )

    if not is_password_correct:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    # JWT Payload
    token_data = {
        "user_id": str(existing_user["_id"]),
        "email": existing_user["email"],
        "role": existing_user["role"]
    }

    # Generate JWT
    access_token = create_access_token(token_data)

    return {
        "message": "Login successful",
        "access_token": access_token,
        "token_type": "bearer"
    }