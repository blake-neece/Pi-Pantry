from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Pi Pantry"
    api_version: str = "v1"
    schema_version: str = "0.1.0"
    database_url: str = "postgresql+psycopg://pi_pantry:pi_pantry@db:5432/pi_pantry"
    log_level: str = "INFO"

    class Config:
        env_file = ".env"
        env_prefix = ""
        case_sensitive = False


settings = Settings()
