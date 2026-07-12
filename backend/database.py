import os##helps to read the enviornment variables
from dotenv import load_dotenv
from pymongo import MongoClient
load_dotenv()

MONGODB_URL=os.getenv("MONGODB_URL")
DATABASE_NAME=os.getenv("DATABASE_NAME")

client=MongoClient(MONGODB_URL)
db=client[DATABASE_NAME]

users_collection=db["users"]
listings_collection=db["listings"]
tenant_profiles_collection=db["tenant_profiles"]
compatibility_scores_collection = db["compatibility_scores"]
interests_collection = db["interests"]
messages_collection = db["messages"]

try:
    client.admin.command("ping")## this sends the command to mongodb asking are you reachable!!
    print("MongoDB connected successfully!!")
except Exception as error:
    print("MongoDB connection failed")
    print(error)
##pipeline=python->pymongo client->mongodb cluster