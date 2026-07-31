"""create application_state table

Revision ID: 20260730_01
Revises: 
Create Date: 2026-07-30 00:00:00.000000
"""

from alembic import op
import sqlalchemy as sa

revision = "20260730_01"
down_revision = None
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        "application_state",
        sa.Column("id", sa.String(length=36), primary_key=True, nullable=False),
        sa.Column("application_name", sa.String(length=255), nullable=False),
        sa.Column("schema_version", sa.String(length=50), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), onupdate=sa.func.now(), nullable=False),
    )


def downgrade():
    op.drop_table("application_state")
