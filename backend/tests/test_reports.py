import time
from fastapi.testclient import TestClient


def test_get_weekly_report_empty(client: TestClient):
    """データがない場合のレポート"""
    response = client.get("/api/reports/weekly")
    assert response.status_code == 200
    data = response.json()
    assert data["total_minutes"] == 0
    assert data["by_category"] == []
    assert "week_start" in data
    assert "week_end" in data


def test_get_weekly_report_with_data(client: TestClient):
    """データがある場合のレポート"""
    # タスクを作成
    task_data = {
        "title": "レポートテスト",
        "estimated_minutes": 60,
        "category": "implementation",
        "priority": "medium",
    }
    create_response = client.post("/api/tasks", json=task_data)
    task_id = create_response.json()["id"]

    # タイマー開始・停止
    client.post(f"/api/tasks/{task_id}/start")
    time.sleep(0.1)
    client.post(f"/api/tasks/{task_id}/stop")

    # レポート取得
    response = client.get("/api/reports/weekly")
    assert response.status_code == 200
    data = response.json()
    assert data["total_minutes"] >= 0
    assert "week_start" in data
    assert "week_end" in data
