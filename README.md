# Task Management API

This is a FastAPI-based Task Management API that allows users to create, read, update, and delete their tasks. It includes JWT authentication and uses SQLModel for database interactions with PostgreSQL.

## Prerequisites

- Python 3.11 or later
- Poetry for dependency management
- A running PostgreSQL instance

## Environment Setup

### Clone the Repository
```bash
git clone <repository_url> # Replace with your repository URL
cd phase 2 # Or the root directory of the cloned repository
```

### Configure Environment Variables
The application requires a database connection string and a JWT secret. Create a `.env` file in the `backend/` directory with the following content:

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
Navigate to the `backend/` directory and use Poetry to install the required packages.

```bash
cd backend
poetry install
```

This will create a virtual environment and install all dependencies listed in `poetry.lock`.

## Database Setup

Ensure your PostgreSQL server is running and that the database specified in `DATABASE_URL` exists.

The application uses SQLModel, which will automatically create the necessary `user` and `task` tables upon application startup.

## Running the Application

Activate the virtual environment and start the Uvicorn server from within the `backend/` directory.

```bash
cd backend
poetry shell
uvicorn src.main:app --reload
```

The API will be available at `http://127.0.0.1:8000`.

You can access the interactive OpenAPI documentation at `http://127.0.0.1:8000/docs`.

## Running Tests

The test suite uses `pytest`. To run the tests, ensure you are in the `backend/` directory with the virtual environment activated.

```bash
cd backend
poetry shell

# Run all tests
pytest
```
