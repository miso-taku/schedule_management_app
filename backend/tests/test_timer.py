import time
from fastapi.testclient import TestClient


def test_start_timer(client: TestClient):
    """タイマーを開始できる"""
    # タスクを作成
    task_data = {
        "title": "タイマーテスト",
        "estimated_minutes": 60,
        "category": "implementation",
        "priority": "medium",
    }
    create_response = client.post("/api/tasks", json=task_data)
    task_id = create_response.json()["id"]

    # タイマー開始
    response = client.post(f"/api/tasks/{task_id}/start")
    assert response.status_code == 200
    data = response.json()
    assert data["task_id"] == task_id
    assert "time_entry_id" in data
    assert "started_at" in data


def test_stop_timer(client: TestClient):
    """タイマーを停止できる"""
    # タスクを作成
    task_data = {
        "title": "タイマー停止テスト",
        "estimated_minutes": 60,
        "category": "implementation",
        "priority": "medium",
    }
    create_response = client.post("/api/tasks", json=task_data)
    task_id = create_response.json()["id"]

    # タイマー開始
    client.post(f"/api/tasks/{task_id}/start")

    # 少し待機
    time.sleep(0.1)

    # タイマー停止
    response = client.post(f"/api/tasks/{task_id}/stop")
    assert response.status_code == 200
    data = response.json()
    assert data["task_id"] == task_id
    assert "ended_at" in data
    assert "duration_minutes" in data
    assert "total_actual_minutes" in data


def test_stop_timer_not_running(client: TestClient):
    """計測中でないタスクを停止しようとするとエラー"""
    # タスクを作成
    task_data = {
        "title": "非計測タスク",
        "estimated_minutes": 60,
        "category": "implementation",
        "priority": "medium",
    }
    create_response = client.post("/api/tasks", json=task_data)
    task_id = create_response.json()["id"]

    # タイマー停止（開始していない）
    response = client.post(f"/api/tasks/{task_id}/stop")
    assert response.status_code == 400


def test_start_timer_auto_stops_other(client: TestClient):
    """別のタスクでタイマー開始すると、前のタスクは自動停止"""
    # タスク1を作成
    task1_data = {
        "title": "タスク1",
        "estimated_minutes": 60,
        "category": "implementation",
        "priority": "medium",
    }
    task1_response = client.post("/api/tasks", json=task1_data)
    task1_id = task1_response.json()["id"]

    # タスク2を作成
    task2_data = {
        "title": "タスク2",
        "estimated_minutes": 60,
        "category": "design",
        "priority": "high",
    }
    task2_response = client.post("/api/tasks", json=task2_data)
    task2_id = task2_response.json()["id"]

    # タスク1のタイマー開始
    client.post(f"/api/tasks/{task1_id}/start")

    # タスク2のタイマー開始（タスク1は自動停止されるはず）
    client.post(f"/api/tasks/{task2_id}/start")

    # タスク1が計測中でないことを確認
    task1_detail = client.get(f"/api/tasks/{task1_id}")
    assert task1_detail.json()["is_running"] is False

    # タスク2が計測中であることを確認
    task2_detail = client.get(f"/api/tasks/{task2_id}")
    assert task2_detail.json()["is_running"] is True


def test_delete_running_task_fails(client: TestClient):
    """計測中のタスクは削除できない"""
    # タスクを作成
    task_data = {
        "title": "削除不可タスク",
        "estimated_minutes": 60,
        "category": "implementation",
        "priority": "medium",
    }
    create_response = client.post("/api/tasks", json=task_data)
    task_id = create_response.json()["id"]

    # タイマー開始
    client.post(f"/api/tasks/{task_id}/start")

    # 削除を試みる
    response = client.delete(f"/api/tasks/{task_id}")
    assert response.status_code == 400
