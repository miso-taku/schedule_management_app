# 技術仕様書

## 1. 技術スタック

### 1.1 概要

| レイヤー | 技術 | バージョン |
|----------|------|------------|
| フロントエンド | React | 18.x |
| 言語（FE） | TypeScript | 5.x |
| ビルドツール | Vite | 5.x |
| スタイリング | Tailwind CSS | 3.x |
| HTTPクライアント | Axios | 1.x |
| バックエンド | FastAPI | 0.110.x |
| 言語（BE） | Python | 3.11+ |
| ORM | SQLModel | 0.0.16+ |
| データベース | SQLite | 3.x |
| パッケージ管理（FE） | npm | 10.x |
| パッケージ管理（BE） | pip / venv | - |

### 1.2 選定理由

| 技術 | 選定理由 |
|------|----------|
| React + TypeScript | 型安全性、エコシステムの充実 |
| Vite | 高速なHMR、シンプルな設定 |
| Tailwind CSS | ユーティリティファースト、カスタマイズ容易 |
| FastAPI | 高速、自動ドキュメント生成、型ヒントサポート |
| SQLModel | FastAPIとの親和性、Pydanticベース |
| SQLite | セットアップ不要、ローカル運用に最適 |

## 2. システムアーキテクチャ

### 2.1 全体構成

```
┌─────────────────────────────────────────────────────────────┐
│                        Client (Browser)                      │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                   React Application                     │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐             │ │
│  │  │  Pages   │  │Components│  │  Hooks   │             │ │
│  │  └──────────┘  └──────────┘  └──────────┘             │ │
│  │                      │                                  │ │
│  │              ┌───────▼───────┐                         │ │
│  │              │  API Client   │                         │ │
│  │              │   (Axios)     │                         │ │
│  │              └───────────────┘                         │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────┬───────────────────────────────────┘
                          │ HTTP (localhost:5173 → localhost:8000)
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                    FastAPI Server (:8000)                    │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                     Routers                             │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐             │ │
│  │  │  tasks   │  │  timer   │  │ reports  │             │ │
│  │  └──────────┘  └──────────┘  └──────────┘             │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                    Services                             │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐             │ │
│  │  │TaskService│ │TimerService│ │ReportService│          │ │
│  │  └──────────┘  └──────────┘  └──────────┘             │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                   SQLModel ORM                          │ │
│  │  ┌──────────┐  ┌──────────┐                           │ │
│  │  │   Task   │  │TimeEntry │                           │ │
│  │  └──────────┘  └──────────┘                           │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                   SQLite Database                            │
│                  (data/chronowork.db)                        │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 ポート構成

| サービス | ポート | 用途 |
|----------|--------|------|
| React (Vite dev server) | 5173 | フロントエンド開発サーバー |
| FastAPI | 8000 | バックエンドAPIサーバー |

### 2.3 CORS設定

開発環境ではフロントエンドとバックエンドが別ポートで動作するため、CORS設定が必要。

```python
# FastAPI CORS設定
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## 3. ディレクトリ構成

### 3.1 プロジェクトルート

```
schedule_management_app/
├── frontend/                 # Reactアプリケーション
├── backend/                  # FastAPIアプリケーション
├── data/                     # SQLiteデータベースファイル
├── docs/                     # ドキュメント
├── .steering/                # 作業単位のドキュメント
├── ai_review/                # AIレビュー結果
├── QA/                       # Q&A記録
├── CLAUDE.md                 # プロジェクトルール
└── README.md                 # プロジェクト説明
```

### 3.2 フロントエンド構成

```
frontend/
├── public/
│   └── favicon.ico
├── src/
│   ├── api/
│   │   └── client.ts              # Axiosインスタンス、API関数
│   ├── components/
│   │   ├── common/
│   │   │   ├── Badge.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── ConfirmDialog.tsx
│   │   │   └── Modal.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Layout.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── report/
│   │   │   ├── CategoryChart.tsx
│   │   │   └── WeeklyReport.tsx
│   │   ├── task/
│   │   │   ├── CompletedTaskList.tsx
│   │   │   ├── TaskForm.tsx
│   │   │   ├── TaskItem.tsx
│   │   │   ├── TaskList.tsx
│   │   │   └── TaskModal.tsx
│   │   └── timer/
│   │       └── TimerButton.tsx
│   ├── contexts/
│   │   └── TaskContext.tsx        # タスク・タイマー状態管理
│   ├── hooks/
│   │   ├── useReport.ts
│   │   ├── useTasks.ts
│   │   └── useTimer.ts
│   ├── pages/
│   │   ├── CompletedTaskPage.tsx
│   │   ├── ReportPage.tsx
│   │   └── TaskListPage.tsx
│   ├── types/
│   │   └── index.ts               # 型定義
│   ├── utils/
│   │   └── format.ts              # フォーマット関数
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

### 3.3 バックエンド構成

```
backend/
├── app/
│   ├── api/
│   │   ├── __init__.py
│   │   ├── tasks.py               # タスクCRUD エンドポイント
│   │   ├── timer.py               # タイマー エンドポイント
│   │   └── reports.py             # レポート エンドポイント
│   ├── models/
│   │   ├── __init__.py
│   │   ├── task.py                # Task モデル
│   │   └── time_entry.py          # TimeEntry モデル
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── task.py                # Task リクエスト/レスポンススキーマ
│   │   ├── timer.py               # Timer リクエスト/レスポンススキーマ
│   │   └── report.py              # Report レスポンススキーマ
│   ├── services/
│   │   ├── __init__.py
│   │   ├── task_service.py        # タスク ビジネスロジック
│   │   ├── timer_service.py       # タイマー ビジネスロジック
│   │   └── report_service.py      # レポート ビジネスロジック
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py              # 設定
│   │   └── database.py            # DB接続
│   └── main.py                    # FastAPIアプリケーション
├── tests/
│   ├── __init__.py
│   ├── test_tasks.py
│   ├── test_timer.py
│   └── test_reports.py
├── requirements.txt
└── README.md
```

## 4. データベース設計

### 4.1 データベースファイル

- **ファイル名**: `chronowork.db`
- **保存場所**: `data/chronowork.db`
- **文字コード**: UTF-8

### 4.2 テーブル作成SQL

```sql
-- Task テーブル
CREATE TABLE IF NOT EXISTS task (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    estimated_minutes INTEGER NOT NULL,
    actual_minutes INTEGER NOT NULL DEFAULT 0,
    category VARCHAR(20) NOT NULL,
    priority VARCHAR(10) NOT NULL DEFAULT 'medium',
    due_date DATE,
    status VARCHAR(20) NOT NULL DEFAULT 'not_started',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completed_at DATETIME
);

-- TimeEntry テーブル
CREATE TABLE IF NOT EXISTS time_entry (
    id VARCHAR(36) PRIMARY KEY,
    task_id VARCHAR(36) NOT NULL,
    started_at DATETIME NOT NULL,
    ended_at DATETIME,
    duration_minutes INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (task_id) REFERENCES task(id) ON DELETE CASCADE
);

-- インデックス
CREATE INDEX IF NOT EXISTS idx_task_status ON task(status);
CREATE INDEX IF NOT EXISTS idx_task_priority ON task(priority);
CREATE INDEX IF NOT EXISTS idx_time_entry_task_id ON time_entry(task_id);
CREATE INDEX IF NOT EXISTS idx_time_entry_started_at ON time_entry(started_at);
```

### 4.3 外部キー制約

- TimeEntry.task_id → Task.id（CASCADE DELETE）
- タスク削除時に関連するTimeEntryも自動削除

## 5. API仕様

### 5.1 共通仕様

| 項目 | 仕様 |
|------|------|
| ベースURL | http://localhost:8000/api |
| Content-Type | application/json |
| 文字コード | UTF-8 |
| 日時形式 | ISO 8601（例: 2026-01-15T10:00:00Z） |
| 日付形式 | YYYY-MM-DD（例: 2026-01-15） |

### 5.2 エラーレスポンス形式

```json
{
  "detail": "エラーメッセージ"
}
```

バリデーションエラー（422）の場合:

```json
{
  "detail": [
    {
      "loc": ["body", "title"],
      "msg": "field required",
      "type": "value_error.missing"
    }
  ]
}
```

### 5.3 HTTPステータスコード

| ステータス | 意味 | 使用場面 |
|-----------|------|----------|
| 200 | OK | 取得・更新成功 |
| 201 | Created | 作成成功 |
| 204 | No Content | 削除成功 |
| 400 | Bad Request | リクエスト不正 |
| 404 | Not Found | リソースなし |
| 422 | Unprocessable Entity | バリデーションエラー |
| 500 | Internal Server Error | サーバーエラー |

## 6. フロントエンド設計

### 6.1 状態管理

| 状態 | 管理方法 | 説明 |
|------|----------|------|
| タスク一覧 | React Context | 全画面で共有 |
| 計測中タスクID | React Context | タイマー表示に使用 |
| フォーム入力値 | useState | コンポーネントローカル |
| モーダル開閉 | useState | コンポーネントローカル |

### 6.2 API通信

- **ライブラリ**: Axios
- **キャッシュ**: なし（毎回APIから取得）
- **エラーハンドリング**: トースト通知

```typescript
// api/client.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
```

### 6.3 タイマー実装

```typescript
// hooks/useTimer.ts
// 1秒間隔でsetIntervalを使用
// ブラウザタブ非アクティブ時も継続（ただしブラウザ閉じで消失）

const [elapsedSeconds, setElapsedSeconds] = useState(0);

useEffect(() => {
  if (!isRunning) return;

  const interval = setInterval(() => {
    setElapsedSeconds(prev => prev + 1);
  }, 1000);

  return () => clearInterval(interval);
}, [isRunning]);
```

### 6.4 ルーティング

| パス | ページ | 説明 |
|------|--------|------|
| / | TaskListPage | タスク一覧（デフォルト） |
| /completed | CompletedTaskPage | 完了タスク |
| /report | ReportPage | 週次レポート |

- **ライブラリ**: React Router DOM v6

## 7. バックエンド設計

### 7.1 レイヤー構成

```
Router (API層)
    ↓ リクエスト/レスポンス処理
Service (ビジネスロジック層)
    ↓ データ操作
Model (データアクセス層)
    ↓ ORM
Database (SQLite)
```

### 7.2 依存性注入

```python
# FastAPI Depends を使用
from fastapi import Depends
from sqlmodel import Session

def get_session():
    with Session(engine) as session:
        yield session

@router.get("/tasks")
def get_tasks(session: Session = Depends(get_session)):
    ...
```

### 7.3 トランザクション管理

- 各APIリクエストごとにセッションを生成
- 正常終了時にcommit、例外時にrollback

## 8. 開発環境

### 8.1 必要なソフトウェア

| ソフトウェア | バージョン | 用途 |
|--------------|------------|------|
| Node.js | 20.x LTS | フロントエンド実行 |
| Python | 3.11+ | バックエンド実行 |
| Git | 最新版 | バージョン管理 |

### 8.2 セットアップ手順

#### フロントエンド

```bash
cd frontend
npm install
npm run dev
```

#### バックエンド

```bash
cd backend
python -m venv venv
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload
```

### 8.3 起動確認

| URL | 期待動作 |
|-----|----------|
| http://localhost:5173 | Reactアプリ表示 |
| http://localhost:8000/docs | FastAPI Swagger UI |
| http://localhost:8000/api/tasks | タスク一覧JSON |

## 9. テスト

### 9.1 テスト方針

| レイヤー | テスト種別 | ツール |
|----------|-----------|--------|
| フロントエンド | 手動テスト | ブラウザ |
| バックエンド | 単体テスト | pytest |
| API | 結合テスト | pytest + httpx |

### 9.2 テスト実行

```bash
cd backend
pytest
```

## 10. ログ

### 10.1 ログ方針

- **開発環境**: コンソール出力（INFO以上）
- **本番環境**: 対象外（ローカル専用のため）

### 10.2 ログ出力内容

| レベル | 内容 |
|--------|------|
| INFO | APIリクエスト受信、処理完了 |
| WARNING | 想定内のエラー（バリデーション等） |
| ERROR | 想定外のエラー |

```python
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
```

## 11. パフォーマンス

### 11.1 要件（PRDより）

| 項目 | 要件 |
|------|------|
| 画面表示 | 1秒以内にレンダリング完了 |
| タイマー更新 | 1秒間隔で表示更新 |
| データ保存 | 操作後0.5秒以内に保存完了 |

### 11.2 実装方針

- SQLiteはローカルファイルのため、ネットワーク遅延なし
- インデックスを適切に設定（status, priority, started_at）
- タスク数上限の想定: 10,000件程度

## 12. セキュリティ

### 12.1 対象外（ローカル専用のため）

- 認証・認可
- HTTPS
- データ暗号化
- CSRF対策

### 12.2 実装する対策

| 対策 | 内容 |
|------|------|
| 入力バリデーション | FastAPI Pydantic による型チェック |
| SQLインジェクション | SQLModel ORM 使用で自動対策 |
| XSS | React による自動エスケープ |

## 13. 制約事項

### 13.1 技術的制約

| 制約 | 理由 |
|------|------|
| シングルユーザー | ローカル専用設計 |
| シングルタブ推奨 | 複数タブでの同時操作は非対応 |
| Chrome最新版 | 他ブラウザは動作保証外 |
| デスクトップのみ | モバイル・レスポンシブ非対応 |

### 13.2 データ制約

| 制約 | 値 |
|------|-----|
| タスク名最大長 | 100文字 |
| 見積もり時間範囲 | 1〜9999分 |
| 実績時間範囲 | 0〜9999分 |
