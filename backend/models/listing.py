from datetime import date
from typing import List
from pydantic import BaseModel,Field

class ListingCreate(BaseModel):
    location:str=Field(...,min_length=3)
    rent:float=Field(...,gt=0)
    available_from:date
    room_type:str
    furnishing:str
    photos:List[str]=[]


class ListingUpdate(BaseModel):
    location:str| None=None
    rent:float|None=None
    available_from:date|None=None
    room_type:str|None=None
    furnishing:str|None=None
    photos:str|None=None
