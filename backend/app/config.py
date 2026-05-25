"""
Configuration module for FastAPI application.

This module handles all environment-based configurations using Pydantic,
ensuring type safety and validation for all settings.

Design Pattern: Singleton configuration object
Benefits: 
  - Centralized settings management
  - Type-safe environment variables
  - Easy to test and override
"""

from pydantic_settings import BaseSettings
from typing import List
import os


class Settings(BaseSettings):
    """
    Application settings loaded from environment variables.
    
    Pydantic's BaseSettings automatically:
    - Loads from .env files
    - Validates data types
    - Provides default values
    - Makes settings available throughout the app
    """
    
    # ==========================================
    # Application Environment
    # ==========================================
    ENVIRONMENT: str = "development"
    DEBUG: bool = True
    API_PORT: int = 8000
    API_HOST: str = "0.0.0.0"
    API_VERSION: str = "1.0.0"
    
    # ==========================================
    # CORS & Frontend Configuration
    # ==========================================
    FRONTEND_URL: str = "http://localhost:3000"
    ALLOWED_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:8000"]
    
    # ==========================================
    # Database Configuration
    # ==========================================
    MONGODB_URL: str = "mongodb://localhost:27017"
    DATABASE_NAME: str = "resume_analyzer"
    DATABASE_TIMEOUT: int = 30
    
    # ==========================================
    # JWT Authentication
    # ==========================================
    SECRET_KEY: str = "your-super-secret-key-change-this-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    
    # ==========================================
    # File Upload Settings
    # ==========================================
    MAX_FILE_SIZE_MB: int = 10
    UPLOAD_DIRECTORY: str = "uploads"
    ALLOWED_EXTENSIONS: List[str] = ["pdf", "docx"]
    
    # ==========================================
    # NLP & AI Models
    # ==========================================
    EMBEDDING_MODEL: str = "all-MiniLM-L6-v2"  # Fast, lightweight model
    SPACY_MODEL: str = "en_core_web_sm"  # NER model
    
    # ==========================================
    # Logging & Monitoring
    # ==========================================
    LOG_LEVEL: str = "INFO"
    LOG_FORMAT: str = "json"
    
    # ==========================================
    # Feature Flags
    # ==========================================
    ENABLE_ANALYTICS: bool = True
    ENABLE_CACHE: bool = True
    CACHE_EXPIRY_MINUTES: int = 60
    
    class Config:
        """Configuration for Pydantic settings."""
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = True
    
    @property
    def MAX_FILE_SIZE_BYTES(self) -> int:
        """Convert MB to bytes for file validation."""
        return self.MAX_FILE_SIZE_MB * 1024 * 1024
    
    @property
    def UPLOADS_PATH(self) -> str:
        """Ensure uploads directory exists."""
        if not os.path.exists(self.UPLOAD_DIRECTORY):
            os.makedirs(self.UPLOAD_DIRECTORY, exist_ok=True)
        return self.UPLOAD_DIRECTORY
    
    def is_production(self) -> bool:
        """Check if running in production mode."""
        return self.ENVIRONMENT.lower() == "production"
    
    def is_development(self) -> bool:
        """Check if running in development mode."""
        return self.ENVIRONMENT.lower() == "development"


# Global settings instance
# Usage throughout the app: from app.config import settings
settings = Settings()
