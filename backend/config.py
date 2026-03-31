from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    # LLM Configuration
    llm_provider: str = "openai"  # openai, anthropic, ollama
    llm_model: str = "gpt-4o"
    openai_api_key: Optional[str] = None
    anthropic_api_key: Optional[str] = None
    ollama_base_url: str = "http://localhost:11434"

    # Analysis settings
    max_transcript_words: int = 50000
    analysis_timeout_seconds: int = 300  # 5 minutes per analyst
    parallel_analysts: int = 6

    # Database
    database_url: str = "sqlite+aiosqlite:///./thirdeye.db"

    # Server
    host: str = "0.0.0.0"
    port: int = 8000
    cors_origins: str = "http://localhost:5173,http://localhost:3000,http://localhost:4173"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
