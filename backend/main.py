"""ThirdEye Meeting Intelligence — FastAPI Backend."""
from __future__ import annotations

import logging
import sys

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from config import settings
from services.db import init_db
from routes.analysis import router as analysis_router

# Logging setup
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)-7s | %(name)s | %(message)s",
    handlers=[logging.StreamHandler(sys.stdout)],
)
logger = logging.getLogger("thirdeye")

# ── App ──────────────────────────────────────────────────────────────────

app = FastAPI(
    title="ThirdEye — Meeting Intelligence API",
    description="AI-powered meeting analysis: power dynamics, hidden agendas, emotional trajectories, and predictions.",
    version="1.0.0",
)

# CORS
origins = [o.strip() for o in settings.cors_origins.split(",")]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(analysis_router)


@app.on_event("startup")
async def startup():
    logger.info("👁️  ThirdEye Meeting Intelligence starting up...")
    await init_db()
    logger.info("✅ Database initialized")
    logger.info("🌐 CORS origins: %s", origins)
    logger.info("🚀 ThirdEye ready at http://%s:%s", settings.host, settings.port)


@app.get("/health")
async def health_check():
    return {
        "status": "ok",
        "service": "ThirdEye Meeting Intelligence",
        "version": "1.0.0",
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host=settings.host,
        port=settings.port,
        reload=True,
    )
