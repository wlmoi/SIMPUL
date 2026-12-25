import json
from unittest.mock import patch
from fastapi.testclient import TestClient
from server.app import app

client = TestClient(app)
path = "/api/ai/insights"
headers = {"Authorization": "Bearer local-test"}
data = {"count": 2, "meanDwellSec": 15, "byZone": {"private": 2},
        "byType": {"Jemput": 1, "private": 1}}


def test_poc_boundary(monkeypatch):
    monkeypatch.setenv("SIMPUL_AI_PROVIDER", "iforte")
    monkeypatch.setenv("SIMPUL_API_TOKEN", "local-test")
    monkeypatch.delenv("LLM_API_KEY", raising=False)
    assert client.post(path, json=data).status_code == 401
    assert client.post(path, headers=headers, json=data).status_code == 503
    monkeypatch.setenv("LLM_API_KEY", "dummy-secret")
    assert client.get("/.env.poc").status_code == 404
    assert client.post(path, headers={**headers, "Origin": "https://other.invalid"}, json=data).status_code == 403
    with patch("server.providers.build_opener") as factory:
        transport = factory.return_value.open
        read = transport.return_value.__enter__.return_value.read
        result = dict(summary="Ringkas", findings=[], limitations=[], nextSteps=[])
        read.return_value = json.dumps({"choices": [{"message": {"content": json.dumps(result)}}]}).encode()
        r = client.post(path, headers=headers, json=data)
        assert r.status_code == 200 and r.json()["verified"] is False
        assert "dummy-secret" not in r.text and r.headers["cache-control"] == "no-store"
        req = transport.call_args.args[0]
        assert b"private" not in req.data and req.get_header("Authorization") == "Bearer dummy-secret"
        read.return_value = b'{"choices":[]}'
        assert client.post(path, headers=headers, json=data).status_code == 502
