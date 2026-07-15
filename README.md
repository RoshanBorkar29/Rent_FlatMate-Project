# Rent & Flatmate Finder

An AI-powered room rental platform where owners can post room listings and tenants can search for suitable rooms based on their preferences.

## Features

### Authentication
- Owner, Tenant, and Admin registration & login
- JWT-based authentication
- Role-based access control

### Owner
- Create room listings
- View own listings
- Update listings
- Delete listings
- Mark listings as filled

### Tenant
- Create and update tenant profile
- Browse available room listings
- View room details

### AI Compatibility
- Compatibility score generation using Gemini AI
- Rule-based fallback if AI is unavailable
- Compatibility explanation for each listing

### Interest & Chat
- Send interest requests to owners
- Accept or reject requests
- Real-time chat using WebSockets
- Chat messages stored in MongoDB

## Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS

### Backend
- FastAPI
- Python

### Database
- MongoDB Atlas

### Authentication
- JWT
- Passlib (bcrypt)

### AI
- Google Gemini API

## Project Status

✅ Authentication  
✅ Owner Listing Management  
✅ Tenant Profile Management  
✅ Room Listings & Details  
✅ AI Compatibility Scoring  
✅ Interest Requests  
✅ Real-time Chat  

🚧 Email Notifications (In Progress)

## Run Locally

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```# Rent_FlatMate-Project
