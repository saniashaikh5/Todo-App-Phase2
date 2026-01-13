# Data Model: Task Management API

**Branch**: `001-task-crud-api` | **Date**: 2026-01-09 | **Spec**: [spec.md](./spec.md)
**Source**: `specs/001-task-crud-api/spec.md#functional-requirements`

This document defines the SQLModel schema for the `Task` entity, which will be stored in a PostgreSQL database.

## User Schema (Reference)

For context, the `User` model is assumed to exist and is managed by a separate part of the application. It provides the `id` for the foreign key relationship.

```python
# (Assumed) located in a shared models directory
import sqlmodel

class User(sqlmodel.SQLModel, table=True):
    id: int = sqlmodel.Field(default=None, primary_key=True)
    # ... other user fields
```

## Task Schema

This is the primary data model for this feature. It directly implements requirements `FR-004`, `FR-005`, and `FR-007` from the specification.

```python
# To be created at: backend/src/models/task.py

from datetime import datetime
from typing import Optional

import sqlalchemy as sa
import sqlmodel

class Task(sqlmodel.SQLModel, table=True):
    """
    Represents a single task item in the database.
    """
    id: Optional[int] = sqlmodel.Field(default=None, primary_key=True)
    title: str = sqlmodel.Field(..., max_length=100)
    description: Optional[str] = sqlmodel.Field(default=None, max_length=500)
    completed: bool = sqlmodel.Field(default=False)
    
    user_id: int = sqlmodel.Field(foreign_key="user.id", index=True)
    
    created_at: datetime = sqlmodel.Field(
        default_factory=datetime.utcnow,
        sa_column=sa.Column(sa.DateTime(timezone=True), nullable=False)
    )
    updated_at: datetime = sqlmodel.Field(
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

```

## Table Definition (SQL)

The following SQL statement represents the table that will be created by SQLModel based on the schema above.

```sql
CREATE TABLE task (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description VARCHAR(500),
    completed BOOLEAN NOT NULL DEFAULT false,
    user_id INTEGER NOT NULL REFERENCES "user"(id),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL
);

-- Indexes created based on the model
CREATE INDEX ix_task_user_id ON task (user_id);
CREATE INDEX ix_task_user_id_created_at ON task (user_id, created_at);
```

## Rationale for Choices

- **SQLModel**: Chosen as per the project's technical stack for its combination of Pydantic data validation and SQLAlchemy ORM capabilities.
- **`id` as `Optional[int]`**: This is standard for SQLModel, as the ID is only assigned by the database after creation.
- **`user_id` FK**: Enforces referential integrity at the database level, ensuring a task cannot exist without a valid user.
- **Timestamps with Timezone**: `TIMESTAMP WITH TIME ZONE` is a best practice for storing time data to avoid ambiguity. `default_factory` and `onupdate` handle the automatic population of these fields.
- **Composite Index**: The `(user_id, created_at)` index is critical for the primary query pattern: fetching all tasks for a specific user, usually sorted by date. This fulfills requirement `FR-007`.