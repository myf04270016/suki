from fastapi.testclient import TestClient

from app.main import app


def test_chat_analyze_endpoint() -> None:
    client = TestClient(app)

    response = client.post(
        "/api/chat/analyze",
        json={
            "message": "老板总是否定我",
            "knowledge_base_ids": ["kb_maoxuan"],
            "stream": False,
        },
    )

    assert response.status_code == 200
    data = response.json()
    assert data["problem_understanding"]["problem_type"] == "workplace_conflict"
    assert data["references"] == []
    assert "当前没有来自已入库文档的可靠引用" in data["answer_markdown"]
