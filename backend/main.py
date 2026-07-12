from fastapi import FastAPI
from database import client
from fastapi.middleware.cors import CORSMiddleware
from routes.auth import router as auth_router
from routes.listings import router as listing_router
from routes.tenant import router as  tenant_router
from routes.compatibility import router as compatibilty_router

app=FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(
    auth_router,
    prefix="/auth",
    tags=["Authentication"]
)
app.include_router(
    listing_router,
    prefix="/listings",
    tags=["Listings"]

)
app.include_router(
    tenant_router,
    prefix="/tenant",
    tags=["Tenant"]

)
app.include_router(
    compatibilty_router,
    prefix="/compatibility",
    tags=["Compatibility"]
)
@app.get("/")
def home():
    return{
        "message":"Rent and Flatmate finder API is running!!"
    }