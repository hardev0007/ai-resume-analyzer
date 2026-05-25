"""
Main FastAPI Application Entry Point.

This is the entry point for the FastAPI server. It handles:
- Application initialization
- CORS configuration
- Route registration
- Error handling
- Health checks

Architecture:
  FastAPI App (main.py)
    ├── Routes (app/routes/)
    ├── Services (app/services/)
    ├── Models (app/models/)
    └── Utils (app/utils/)
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import logging
from app.config import settings

# Configure logging
logging.basicConfig(level=settings.LOG_LEVEL)
logger = logging.getLogger(__name__)


# ==========================================
# Lifespan Events (Startup & Shutdown)
# ==========================================
@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Handle startup and shutdown events.
    
    Startup: Initialize resources (models, database connections)
    Shutdown: Clean up resources
    """
    # ========== STARTUP ==========
    logger.info("🚀 Starting AI Resume Analyzer API...")
    logger.info(f"Environment: {settings.ENVIRONMENT}")
    logger.info(f"Debug Mode: {settings.DEBUG}")
    
    # Here we'll load NLP models, connect to MongoDB, etc.
    # We'll add this in later phases
    
    yield  # Application runs
    
    # ========== SHUTDOWN ==========
    logger.info("🛑 Shutting down AI Resume Analyzer API...")
    # Clean up resources here


# ==========================================
# Create FastAPI Application
# ==========================================
app = FastAPI(
    title="AI Resume Analyzer API",
    description="Production-level AI-powered resume analysis and job matching platform",
    version=settings.API_VERSION,
    docs_url="/api/docs",  # Swagger UI
    redoc_url="/api/redoc",  # ReDoc
    lifespan=lifespan
)


# ==========================================
# CORS Configuration
# ==========================================
"""
CORS (Cross-Origin Resource Sharing) allows requests from different domains.

Why it's needed:
- Frontend (localhost:3000) needs to call Backend (localhost:8000)
- Production frontend needs to call production backend

Configuration:
- allowed_origins: Which domains can access the API
- credentials: Allow cookies/authentication
- methods: GET, POST, PUT, DELETE, etc.
- headers: Authorization, Content-Type, etc.
"""
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================
# Health Check Endpoint
# ==========================================
@app.get("/api/health", tags=["Health"])
async def health_check():
    """
    Health check endpoint for monitoring.
    
    Returns:
        dict: Status of the API and its dependencies
        
    Usage:
        curl http://localhost:8000/api/health
    """
    return {
        "status": "healthy",
        "environment": settings.ENVIRONMENT,
        "version": settings.API_VERSION,
        "debug": settings.DEBUG,
        "api_url": f"http://{settings.API_HOST}:{settings.API_PORT}",
        "docs_url": "/api/docs"
    }


# ==========================================
# Welcome Endpoint
# ==========================================
@app.get("/", tags=["Welcome"])
async def root():
    """
    Root endpoint - API information.
    
    Returns:
        dict: API welcome message and documentation links
    """
    return {
        "message": "Welcome to AI Resume Analyzer API",
        "version": settings.API_VERSION,
        "documentation": "/api/docs",
        "health": "/api/health"
    }


# ==========================================
# Route Registration (We'll add these in later phases)
# ==========================================
"""
Phase 2 onwards, we'll register routes here:

from app.routes import resume_routes, job_routes, auth_routes

app.include_router(resume_routes.router, prefix="/api/resume", tags=["Resume"])
app.include_router(job_routes.router, prefix="/api/job", tags=["Job"])
app.include_router(auth_routes.router, prefix="/api/auth", tags=["Authentication"])
"""


# ==========================================
# Global Exception Handlers (We'll add these in later phases)
# ==========================================
"""
Exception handlers for:
- 404 Not Found
- 500 Server Error
- Validation errors
- Custom exceptions
"""


# ==========================================
# Run the application
# ==========================================
if __name__ == "__main__":
    import uvicorn
    
    # Run with: python -m uvicorn app.main:app --reload
    # Or directly: python app/main.py
    uvicorn.run(
        "app.main:app",
        host=settings.API_HOST,
        port=settings.API_PORT,
        reload=settings.DEBUG,
        log_level=settings.LOG_LEVEL.lower()
    )
