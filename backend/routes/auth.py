from fastapi import APIRouter,Depends

from models.user import RegisterUser, LoginUser
from services.auth_service import register_user, login_user
from dependencies.auth_dependency import get_current_user
router = APIRouter()


@router.post("/register")
def register(user: RegisterUser):
    return register_user(user)


@router.post("/login")
def login(user: LoginUser):
    return login_user(user)

@router.get("/me")
def get_me(current_user=Depends(get_current_user)):
    return{
        "id":str(current_user["_id"]),
        "name":current_user["name"],
        "email":current_user["email"],
        "role":current_user["role"]
    }