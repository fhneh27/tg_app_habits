"""add last_ip to users

Revision ID: 002_user_last_ip
Revises: 001_initial
Create Date: 2026-05-24

"""
from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = "002_user_last_ip"
down_revision: Union[str, None] = "001_initial"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("users", sa.Column("last_ip", sa.String(length=45), nullable=True))


def downgrade() -> None:
    op.drop_column("users", "last_ip")
