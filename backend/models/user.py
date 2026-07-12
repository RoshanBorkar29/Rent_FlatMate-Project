from pydantic import BaseModel,Field
from typing import Literal

class RegisterUser(BaseModel):
    name:str=Field(...,min_length=3,max_length=50)
    email:str
    password:str=Field(...,min_length=6)
    role:Literal["tenant","owner","admin"]

class LoginUser(BaseModel):
    email:str
    password:str