# To be created at: backend/src/models/task.py

from datetime import datetime
from typing import Optional

import sqlalchemy as sa
from sqlmodel import Field, SQLModel


class Task(SQLModel, table=True):
    """
    Represents a single task item in the database.
    """
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str = Field(..., max_length=100)
    description: Optional[str] = Field(default=None, max_length=500)
    completed: bool = Field(default=False)
    
    user_id: int = Field(foreign_key="user.id", index=True)
    
    created_at: datetime = Field(
        default_factory=datetime.utcnow,
        sa_column=sa.Column(sa.DateTime(timezone=True), nullable=False)
    )
    updated_at: datetime = Field(
        default_factory=datetime.utcnow,
        sa_column=sa.Column(
            sa.DateTime(timezone=True),
            nullable=False,
            onupdate=datetime.utcnow
        )
    )

    __table_args__ = (
        # Composite index for efficient querying of a user's tasks, ordered by creation date
        # Implements FR-007
        sa.Index("ix_task_user_id_created_at", "user_id", "created_at"),
    )
