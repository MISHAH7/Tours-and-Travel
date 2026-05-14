from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

load_dotenv()

from database import engine, Base
from routers import auth, events, users, safety

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Tutalii Kenya API", version="1.0.0")

# CORS
origins = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(events.router, prefix="/api/events", tags=["Events"])
app.include_router(users.router, prefix="/api/users", tags=["Users"])
app.include_router(safety.router, prefix="/api/safety", tags=["Safety"])

@app.get("/")
def root():
    return {"message": "Tutalii Kenya API", "version": "1.0.0"}
