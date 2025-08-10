from fastapi import FastAPI
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from routes import router

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app
app = FastAPI(title="CAID Terminal Backend", version="1.0")


# --- THIS IS THE NEW, CORRECT ORDER ---
# 1. ADD THE CORS MIDDLEWARE FIRST
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3008"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 2. INCLUDE THE ROUTER SECOND
app.include_router(router)


# Health check endpoint
@app.get("/")
async def root():
    return {"message": "CAID Terminal Backend v1.0", "status": "operational"}

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)
