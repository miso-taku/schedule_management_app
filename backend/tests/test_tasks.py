from fastapi.testclient import TestClient


def test_get_tasks_empty(client: TestClient):
    """タスクが0件の場合、空配列を返す"""
    response = client.get("/api/tasks")
    assert response.status_code == 200
    assert response.json()["tasks"] == []


def test_create_task(client: TestClient):
    """タスクを正常に作成できる"""
    task_data = {
        "title": "テストタスク",
        "estimated_minutes": 60,
        "category": "implementation",
        "priority": "medium",
    }
    response = client.post("/api/tasks", json=task_data)
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "テストタスク"
    assert data["estimated_minutes"] == 60
    assert data["category"] == "implementation"
    assert data["priority"] == "medium"
    assert data["status"] == "not_started"
    assert data["actual_minutes"] == 0
    assert data["is_running"] is False


def test_get_task(client: TestClient):
    """タスク詳細を取得できる"""
    # タスクを作成
    task_data = {
        "title": "詳細取得テスト",
        "estimated_minutes": 30,
        "category": "design",
        "priority": "high",
    }
    create_response = client.post("/api/tasks", json=task_data)
    task_id = create_response.json()["id"]

    # 詳細を取得
    response = client.get(f"/api/tasks/{task_id}")
    assert response.status_code == 200
    assert response.json()["title"] == "詳細取得テスト"


def test_update_task(client: TestClient):
    """タスクを更新できる"""
    # タスクを作成
    task_data = {
        "title": "更新前",
        "estimated_minutes": 60,
        "category": "implementation",
        "priority": "medium",
    }
    create_response = client.post("/api/tasks", json=task_data)
    task_id = create_response.json()["id"]

    # 更新
    update_data = {
        "title": "更新後",
        "status": "in_progress",
    }
    response = client.put(f"/api/tasks/{task_id}", json=update_data)
    assert response.status_code == 200
    assert response.json()["title"] == "更新後"
    assert response.json()["status"] == "in_progress"


def test_delete_task(client: TestClient):
    """タスクを削除できる"""
    # タスクを作成
    task_data = {
        "title": "削除テスト",
        "estimated_minutes": 30,
        "category": "testing",
        "priority": "low",
    }
    create_response = client.post("/api/tasks", json=task_data)
    task_id = create_response.json()["id"]

    # 削除
    response = client.delete(f"/api/tasks/{task_id}")
    assert response.status_code == 204

    # 削除されたことを確認
    response = client.get(f"/api/tasks/{task_id}")
    assert response.status_code == 404


def test_task_not_found(client: TestClient):
    """存在しないタスクを取得すると404"""
    response = client.get("/api/tasks/nonexistent-id")
    assert response.status_code == 404


def test_create_task_validation_error(client: TestClient):
    """バリデーションエラーの場合422"""
    task_data = {
        "title": "",  # 空文字は不可
        "estimated_minutes": 60,
        "category": "implementation",
    }
    response = client.post("/api/tasks", json=task_data)
    assert response.status_code == 422
