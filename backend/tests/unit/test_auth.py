from datetime import timedelta, datetime, timezone

import pytest
from jose import jwt

from backend.src.services.auth import (
    create_access_token,
    get_password_hash,
    verify_password,
    get_current_user,
    oauth2_scheme,
    TokenData
)
from fastapi import HTTPException, status
from unittest.mock import AsyncMock, patch


# Mock settings for testing purposes
class MockSettings:
    SECRET_KEY = "super-secret-test-key"
    ALGORITHM = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES = 1


mock_settings = MockSettings()

# Patch the settings import in auth.py
@pytest.fixture(autouse=True)
def mock_auth_settings():
    with patch('backend.src.services.auth.settings', mock_settings):
        yield


def test_verify_password():
    hashed_password = get_password_hash("testpassword")
    assert verify_password("testpassword", hashed_password) is True
    assert verify_password("wrongpassword", hashed_password) is False


def test_get_password_hash():
    password = "testpassword"
    hashed_password = get_password_hash(password)
    assert hashed_password is not None
    assert isinstance(hashed_password, str)
    assert hashed_password != password


def test_create_access_token():
    data = {"sub": "testuser"}
    token = create_access_token(data)
    assert token is not None
    assert isinstance(token, str)

    # Decode to verify
    decoded_payload = jwt.decode(token, mock_settings.SECRET_KEY, algorithms=[mock_settings.ALGORITHM])
    assert decoded_payload["sub"] == "testuser"
    assert "exp" in decoded_payload


def test_create_access_token_with_expiry():
    data = {"sub": "testuser"}
    expires_delta = timedelta(minutes=5)
    token = create_access_token(data, expires_delta=expires_delta)

    decoded_payload = jwt.decode(token, mock_settings.SECRET_KEY, algorithms=[mock_settings.ALGORITHM])
    assert "exp" in decoded_payload
    # Check if expiration is roughly 5 minutes from now (allowing for slight time differences)
    expected_expire = datetime.now(timezone.utc) + expires_delta
    assert decoded_payload["exp"] == pytest.approx(int(expected_expire.timestamp()), abs=2)


@pytest.mark.asyncio
async def test_get_current_user_valid_token():
    user_data = {"sub": "testuser"}
    token = create_access_token(user_data)
    token_data = await get_current_user(token=token)
    assert token_data.username == "testuser"


@pytest.mark.asyncio
async def test_get_current_user_invalid_token():
    with pytest.raises(HTTPException) as exc_info:
        await get_current_user(token="invalid_token")
    assert exc_info.value.status_code == status.HTTP_401_UNAUTHORIZED
    assert exc_info.value.detail == "Could not validate credentials"


@pytest.mark.asyncio
async def test_get_current_user_expired_token():
    user_data = {"sub": "testuser"}
    # Create a token that expires very quickly
    expired_token = create_access_token(user_data, expires_delta=timedelta(seconds=-1))

    with pytest.raises(HTTPException) as exc_info:
        await get_current_user(token=expired_token)
    assert exc_info.value.status_code == status.HTTP_401_UNAUTHORIZED
    assert exc_info.value.detail == "Could not validate credentials"


@pytest.mark.asyncio
async def test_get_current_user_no_username_in_token():
    # Create a token without a 'sub' claim (which is used for username)
    token_without_sub = create_access_token({})

    with pytest.raises(HTTPException) as exc_info:
        await get_current_user(token=token_without_sub)
    assert exc_info.value.status_code == status.HTTP_401_UNAUTHORIZED
    assert exc_info.value.detail == "Could not validate credentials"