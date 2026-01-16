# 開発ガイドライン

## 1. 概要

本ドキュメントは、Chronoworkプロジェクトの開発における規約とベストプラクティスを定義します。

## 2. コーディング規約

### 2.1 フロントエンド（TypeScript / React）

#### 基本ルール

| 項目 | 規約 |
|------|------|
| インデント | スペース2つ |
| セミコロン | あり |
| クォート | シングルクォート |
| 末尾カンマ | あり |
| 行の最大長 | 100文字（目安） |

#### TypeScript固有

```typescript
// ✅ 良い例
interface Task {
  id: string;
  title: string;
  estimatedMinutes: number;
}

// ✅ 明示的な型注釈（複雑な場合）
const calculateAccuracy = (actual: number, estimated: number): number => {
  return actual / estimated;
};

// ✅ 型推論を活用（シンプルな場合）
const isCompleted = status === 'completed';

// ❌ 悪い例：any型の使用
const data: any = fetchData();
```

#### React固有

```tsx
// ✅ 関数コンポーネント + アロー関数
const TaskItem: React.FC<TaskItemProps> = ({ task, onStart, onStop }) => {
  return (
    <div className="task-item">
      {/* コンテンツ */}
    </div>
  );
};

// ✅ カスタムフックでロジック分離
const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  // ロジック
  return { tasks, addTask, updateTask, deleteTask };
};

// ✅ 早期リターンの活用
if (isLoading) return <LoadingSpinner />;
if (error) return <ErrorMessage error={error} />;
return <TaskList tasks={tasks} />;
```

### 2.2 バックエンド（Python / FastAPI）

#### 基本ルール

| 項目 | 規約 |
|------|------|
| インデント | スペース4つ |
| 行の最大長 | 88文字（Black準拠） |
| インポート順 | 標準ライブラリ → サードパーティ → ローカル |
| 文字列 | ダブルクォート |

#### Python固有

```python
# ✅ 良い例：型ヒントの使用
def get_task_by_id(task_id: str, session: Session) -> Task | None:
    """タスクをIDで取得する"""
    return session.get(Task, task_id)


# ✅ docstringは日本語で記述
def calculate_weekly_report(start_date: date, end_date: date) -> WeeklyReport:
    """
    週次レポートを計算する

    Args:
        start_date: 週の開始日
        end_date: 週の終了日

    Returns:
        カテゴリ別の作業時間集計
    """
    pass


# ❌ 悪い例：型ヒントなし
def get_task(id):
    return db.query(Task).get(id)
```

#### FastAPI固有

```python
# ✅ ルーターの定義
router = APIRouter(prefix="/tasks", tags=["tasks"])


@router.get("", response_model=TaskListResponse)
def get_tasks(
    status: str | None = None,
    session: Session = Depends(get_session),
) -> TaskListResponse:
    """タスク一覧を取得"""
    tasks = task_service.get_tasks(session, status)
    return TaskListResponse(tasks=tasks)


# ✅ 依存性注入の活用
def get_session():
    with Session(engine) as session:
        yield session
```

## 3. 命名規則

### 3.1 フロントエンド

| 対象 | 規則 | 例 |
|------|------|-----|
| コンポーネント | PascalCase | `TaskList`, `TimerButton` |
| 関数 | camelCase | `handleClick`, `fetchTasks` |
| 変数 | camelCase | `taskList`, `isLoading` |
| 定数 | UPPER_SNAKE_CASE | `API_BASE_URL`, `MAX_TITLE_LENGTH` |
| 型/インターフェース | PascalCase | `Task`, `TaskItemProps` |
| カスタムフック | camelCase（use接頭辞） | `useTasks`, `useTimer` |
| イベントハンドラ | camelCase（handle接頭辞） | `handleSubmit`, `handleClick` |
| 真偽値 | camelCase（is/has/can接頭辞） | `isLoading`, `hasError`, `canEdit` |

### 3.2 バックエンド

| 対象 | 規則 | 例 |
|------|------|-----|
| モジュール | snake_case | `task_service.py` |
| クラス | PascalCase | `Task`, `TaskService` |
| 関数 | snake_case | `get_tasks`, `create_task` |
| 変数 | snake_case | `task_list`, `is_running` |
| 定数 | UPPER_SNAKE_CASE | `DATABASE_URL`, `MAX_TITLE_LENGTH` |
| プライベート | _接頭辞 | `_validate_task`, `_calculate_duration` |

### 3.3 データベース

| 対象 | 規則 | 例 |
|------|------|-----|
| テーブル名 | snake_case（単数形） | `task`, `time_entry` |
| カラム名 | snake_case | `estimated_minutes`, `created_at` |
| 外部キー | 参照テーブル_id | `task_id` |
| インデックス | idx_テーブル_カラム | `idx_task_status` |

## 4. スタイリング規約（Tailwind CSS）

### 4.1 クラス順序

以下の順序でクラスを記述する：

1. レイアウト（display, position）
2. サイズ（width, height）
3. スペーシング（margin, padding）
4. 背景・ボーダー
5. テキスト
6. その他

```tsx
// ✅ 良い例
<div className="flex items-center w-full p-4 bg-white border rounded-lg text-gray-800 hover:bg-gray-50">

// ❌ 悪い例（順序がバラバラ）
<div className="text-gray-800 flex bg-white p-4 w-full hover:bg-gray-50 items-center border rounded-lg">
```

### 4.2 色の使用

| 用途 | 色 |
|------|-----|
| 背景（メイン） | `bg-white`, `bg-gray-50` |
| 背景（アクセント） | `bg-blue-500`, `bg-blue-600` |
| テキスト（通常） | `text-gray-800`, `text-gray-600` |
| テキスト（白地） | `text-white` |
| ボーダー | `border-gray-200`, `border-gray-300` |
| 優先度（高） | `bg-red-100`, `text-red-800` |
| 優先度（中） | `bg-yellow-100`, `text-yellow-800` |
| 優先度（低） | `bg-green-100`, `text-green-800` |
| エラー | `text-red-600`, `border-red-500` |
| 成功 | `text-green-600` |

### 4.3 レスポンシブ対応

本プロジェクトはデスクトップ専用のため、レスポンシブ対応は行わない。
最小幅1280pxを想定して実装する。

## 5. Git規約

### 5.1 コミットメッセージ

日本語または英語で、変更内容を簡潔に記述する。

```
# 良い例
タスク作成機能を実装
タイマー停止時のバグを修正
週次レポートのUIを改善

# 英語の場合
Add task creation feature
Fix timer stop bug
Improve weekly report UI
```

#### コミットメッセージのガイドライン

- 1行目は50文字以内を目安
- 動詞で始める（「実装」「修正」「追加」「削除」「改善」）
- 詳細が必要な場合は空行後に本文を記述

```
タイマー停止時のバグを修正

タイマー停止時にactual_minutesが更新されない問題を修正。
duration_minutesの計算ロジックに誤りがあった。
```

### 5.2 ブランチ運用

| ブランチ | 用途 | 命名例 |
|---------|------|--------|
| main | 安定版 | - |
| feature/* | 機能開発 | `feature/add-tag-filter` |
| fix/* | バグ修正 | `fix/timer-calculation` |

#### ブランチ作成の流れ

```bash
# 機能開発
git checkout -b feature/add-tag-filter

# バグ修正
git checkout -b fix/timer-calculation
```

### 5.3 マージ方針

- 基本的にSquash Mergeを使用
- コミット履歴を整理してからマージ

## 6. テスト規約

### 6.1 方針

テストの作成は推奨するが、必須としない。
以下の優先順位で作成を検討する：

1. **ビジネスロジック**（services/）- 優先度高
2. **APIエンドポイント**（api/）- 優先度中
3. **UIコンポーネント** - 優先度低

### 6.2 バックエンドテスト（pytest）

```python
# tests/test_tasks.py
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_get_tasks_empty():
    """タスクが0件の場合、空配列を返す"""
    response = client.get("/api/tasks")
    assert response.status_code == 200
    assert response.json()["tasks"] == []


def test_create_task():
    """タスクを正常に作成できる"""
    task_data = {
        "title": "テストタスク",
        "estimated_minutes": 60,
        "category": "implementation",
        "priority": "medium",
    }
    response = client.post("/api/tasks", json=task_data)
    assert response.status_code == 201
    assert response.json()["title"] == "テストタスク"
```

### 6.3 テストファイル命名

| 種別 | 命名規則 | 例 |
|------|---------|-----|
| バックエンド | test_対象.py | `test_tasks.py` |
| フロントエンド | 対象.test.tsx | `TaskList.test.tsx` |

## 7. エラーハンドリング

### 7.1 フロントエンド

#### API通信エラー

```typescript
// hooks/useTasks.ts
const fetchTasks = async () => {
  try {
    setIsLoading(true);
    const response = await apiClient.get('/tasks');
    setTasks(response.data.tasks);
  } catch (error) {
    // トースト通知でユーザーに通知
    toast.error('タスクの取得に失敗しました');
    console.error('Failed to fetch tasks:', error);
  } finally {
    setIsLoading(false);
  }
};
```

#### バリデーションエラー

```tsx
// components/task/TaskForm.tsx
const [errors, setErrors] = useState<Record<string, string>>({});

const validate = (): boolean => {
  const newErrors: Record<string, string> = {};

  if (!title.trim()) {
    newErrors.title = 'タスク名は必須です';
  } else if (title.length > 100) {
    newErrors.title = 'タスク名は100文字以内で入力してください';
  }

  if (estimatedMinutes < 1 || estimatedMinutes > 9999) {
    newErrors.estimatedMinutes = '見積もり時間は1〜9999分で入力してください';
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

// フォーム内でエラー表示
{errors.title && (
  <p className="text-red-600 text-sm mt-1">{errors.title}</p>
)}
```

### 7.2 バックエンド

#### HTTPException

```python
from fastapi import HTTPException, status


def get_task(task_id: str, session: Session) -> Task:
    """タスクを取得（存在しない場合は404）"""
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="タスクが見つかりません",
        )
    return task


def delete_task(task_id: str, session: Session) -> None:
    """タスクを削除（計測中は削除不可）"""
    task = get_task(task_id, session)

    if is_timer_running(task_id, session):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="計測中のタスクは削除できません",
        )

    session.delete(task)
    session.commit()
```

#### バリデーションエラー

```python
from pydantic import BaseModel, Field, validator


class TaskCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=100)
    estimated_minutes: int = Field(..., ge=1, le=9999)
    category: str
    priority: str = "medium"
    due_date: date | None = None

    @validator("category")
    def validate_category(cls, v):
        valid_categories = [
            "planning", "design", "implementation", "testing",
            "review", "debugging", "research", "operation",
            "meeting", "other"
        ]
        if v not in valid_categories:
            raise ValueError(f"無効なカテゴリです: {v}")
        return v
```

## 8. ドキュメント規約

### 8.1 コードコメント

- コメントは日本語で記述
- 「なぜ」を説明する（「何を」はコードから読み取れる）
- 自明なコードにはコメント不要

```typescript
// ✅ 良い例：なぜを説明
// 同時に複数タスクの計測は不可のため、他タスクを停止
await stopRunningTimer();
await startTimer(taskId);

// ❌ 悪い例：何をを説明（コードから分かる）
// タイマーを停止する
await stopTimer();
```

### 8.2 docstring（Python）

```python
def calculate_accuracy(actual_minutes: int, estimated_minutes: int) -> float:
    """
    見積もり精度を計算する

    Args:
        actual_minutes: 実績時間（分）
        estimated_minutes: 見積もり時間（分）

    Returns:
        精度（実績/見積もり）。1.0より大きい場合は過小見積もり

    Raises:
        ValueError: estimated_minutesが0以下の場合
    """
    if estimated_minutes <= 0:
        raise ValueError("見積もり時間は1以上である必要があります")
    return actual_minutes / estimated_minutes
```

### 8.3 JSDoc（TypeScript）

複雑な関数のみJSDocを記述。シンプルな関数には不要。

```typescript
/**
 * 分を「○時間○分」形式にフォーマット
 * @param minutes - 分数
 * @returns フォーマットされた文字列（例: "2時間30分"）
 */
export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) return `${mins}分`;
  if (mins === 0) return `${hours}時間`;
  return `${hours}時間${mins}分`;
};
```

## 9. フォーマッター/リンター設定

### 9.1 フロントエンド

#### ESLint設定（.eslintrc.cjs）

```javascript
module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'prettier',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
  },
};
```

#### Prettier設定（.prettierrc）

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "tabWidth": 2,
  "printWidth": 100
}
```

### 9.2 バックエンド

#### Ruff設定（pyproject.toml）

```toml
[tool.ruff]
line-length = 88
select = ["E", "F", "I", "W"]
ignore = []

[tool.ruff.isort]
known-first-party = ["app"]

[tool.black]
line-length = 88
target-version = ["py311"]
```

### 9.3 実行コマンド

```bash
# フロントエンド
cd frontend
npm run lint          # ESLintチェック
npm run lint:fix      # ESLint自動修正
npm run format        # Prettierフォーマット

# バックエンド
cd backend
ruff check .          # Ruffチェック
ruff check . --fix    # Ruff自動修正
black .               # Blackフォーマット
```

## 10. セキュリティ規約

### 10.1 入力バリデーション

- すべてのユーザー入力をバリデーション
- フロントエンド・バックエンド両方でバリデーション

### 10.2 XSS対策

- Reactの自動エスケープを活用
- `dangerouslySetInnerHTML`は使用禁止

```tsx
// ❌ 禁止
<div dangerouslySetInnerHTML={{ __html: userInput }} />

// ✅ 安全
<div>{userInput}</div>
```

### 10.3 SQLインジェクション対策

- SQLModel/SQLAlchemyのORMを使用
- 生SQLは原則使用禁止

```python
# ❌ 禁止
session.execute(f"SELECT * FROM task WHERE id = '{task_id}'")

# ✅ 安全
session.get(Task, task_id)
session.exec(select(Task).where(Task.id == task_id))
```

## 11. パフォーマンス規約

### 11.1 フロントエンド

- 不要な再レンダリングを避ける（React.memo, useMemo, useCallback）
- 大量リストには仮想スクロールを検討（将来対応）

### 11.2 バックエンド

- N+1クエリを避ける
- 適切なインデックスを設定

```python
# ❌ N+1クエリ
tasks = session.exec(select(Task)).all()
for task in tasks:
    entries = session.exec(
        select(TimeEntry).where(TimeEntry.task_id == task.id)
    ).all()

# ✅ JOINで一括取得
statement = select(Task, TimeEntry).join(TimeEntry, isouter=True)
results = session.exec(statement).all()
```
