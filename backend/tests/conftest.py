import pytest
from fastapi.testclient import TestClient
from app.main import app


@pytest.fixture
def client():
    # Replace with isolated test database and dependency overrides.
    with TestClient(app) as test_client:
        yield test_client
