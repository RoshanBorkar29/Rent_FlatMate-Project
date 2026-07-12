from pydantic import BaseModel

class CompatibilityResponse(BaseModel):
    score:int
    explanation:str
    method:str

