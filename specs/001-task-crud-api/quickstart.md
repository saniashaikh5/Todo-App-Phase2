# Quickstart: Task Management API

**Branch**: `001-task-crud-api` | **Date**: 2026-01-09 | **Spec**: [spec.md](./spec.md)

This guide provides the steps to set up the local development environment, run the FastAPI application, and execute the test suite.

## Prerequisites

- Python 3.11 or later
- Poetry for dependency management
- A running PostgreSQL instance

## 1. Environment Setup

### Clone the Repository
```bash
git clone <repository_url>
cd <repository_root>
```

### Configure Environment Variables
The application requires a database connection string and a JWT secret. Create a `.env` file in the `backend/` directory.

**File**: `backend/.env`
```ini
# .env

# PostgreSQL connection string
# Example for a local setup:
DATABASE_URL="postgresql://user:password@localhost:5432/mydatabase"

# JWT Secret and Algorithm
# Generate a strong, random secret key
SECRET_KEY="<your_super_secret_key_here>"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Install Dependencies
Navigate to the backend directory and use Poetry to install the required packages.

```bash
cd backend
poetry install
```

This will create a virtual environment and install all dependencies listed in `poetry.lock`.

## 2. Database Setup

Ensure your PostgreSQL server is running and that the database specified in `DATABASE_URL` exists.

The application uses SQLModel, which can automatically create the necessary tables upon startup. When `main.py` is executed, it will include logic to create the `user` and `task` tables if they don't already exist.

## 3. Running the Application

Activate the virtual environment and start the Uvicorn server from within the `backend/` directory.

```bash
cd backend
poetry shell
uvicorn src.main:app --reload
```

The API will be available at `http://127.0.0.1:8000`.

You can access the interactive OpenAPI documentation at `http://127.0.0.1:8000/docs`.

## 4. Running Tests

The test suite uses `pytest`. To run the tests, ensure you are in the `backend/` directory with the virtual environment activated.

You may need to configure a separate test database by setting the `DATABASE_URL` environment variable specifically for the test run if you don't want to use the main development database.

```bash
cd backend
poetry shell

# Run all tests
pytest
```

This will discover and run all test files located in the `backend/tests/` directory.