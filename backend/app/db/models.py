import sqlalchemy as sa
from sqlalchemy.orm import declarative_base

Base = declarative_base()

class ApplicationState(Base):
    __tablename__ = "application_state"

    id = sa.Column(sa.String(36), primary_key=True, nullable=False)
    application_name = sa.Column(sa.String(255), nullable=False)
    schema_version = sa.Column(sa.String(50), nullable=False)
    created_at = sa.Column(sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False)
    updated_at = sa.Column(sa.DateTime(timezone=True), server_default=sa.func.now(), onupdate=sa.func.now(), nullable=False)
