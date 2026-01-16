# リポジトリ構造定義書

## 1. 概要

本ドキュメントは、Chronoworkプロジェクトのリポジトリ構造、ディレクトリの役割、ファイル配置ルールを定義します。

## 2. プロジェクトルート構成

```
schedule_management_app/
├── frontend/                 # フロントエンド（React）
├── backend/                  # バックエンド（FastAPI）
├── data/                     # データファイル（SQLite）
├── docs/                     # 永続的ドキュメント
├── .steering/                # 作業単位のドキュメント
├── CLAUDE.md                 # プロジェクトルール（AI向け）
├── README.md                 # プロジェクト説明
├── .gitignore                # Git除外設定
└── .editorconfig             # エディタ設定
```

### 2.1 ルートディレクトリの役割

| ディレクトリ/ファイル | 役割 | 更新頻度 |
|----------------------|------|----------|
| frontend/ | Reactアプリケーションのソースコード | 高 |
| backend/ | FastAPIアプリケーションのソースコード | 高 |
| data/ | SQLiteデータベースファイル格納 | 自動 |
| docs/ | 永続的な設計ドキュメント | 低 |
| .steering/ | 作業単位のステアリングファイル | 中 |
| CLAUDE.md | AI開発支援向けのプロジェクトルール | 低 |
| README.md | プロジェクトの概要と起動方法 | 低 |

## 3. フロントエンド構成

```
frontend/
├── public/                       # 静的ファイル
│   └── favicon.ico
├── src/                          # ソースコード
│   ├── api/                      # API通信
│   │   └── client.ts
│   ├── components/               # UIコンポーネント
│   │   ├── common/               # 共通コンポーネント
│   │   │   ├── Badge.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── ConfirmDialog.tsx
│   │   │   └── Modal.tsx
│   │   ├── layout/               # レイアウトコンポーネント
│   │   │   ├── Header.tsx
│   │   │   ├── Layout.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── report/               # レポート関連
│   │   │   ├── CategoryChart.tsx
│   │   │   └── WeeklyReport.tsx
│   │   ├── task/                 # タスク関連
│   │   │   ├── CompletedTaskList.tsx
│   │   │   ├── TaskForm.tsx
│   │   │   ├── TaskItem.tsx
│   │   │   ├── TaskList.tsx
│   │   │   └── TaskModal.tsx
│   │   └── timer/                # タイマー関連
│   │       └── TimerButton.tsx
│   ├── contexts/                 # React Context
│   │   └── TaskContext.tsx
│   ├── hooks/                    # カスタムフック
│   │   ├── useReport.ts
│   │   ├── useTasks.ts
│   │   └── useTimer.ts
│   ├── pages/                    # ページコンポーネント
│   │   ├── CompletedTaskPage.tsx
│   │   ├── ReportPage.tsx
│   │   └── TaskListPage.tsx
│   ├── types/                    # 型定義
│   │   └── index.ts
│   ├── utils/                    # ユーティリティ関数
│   │   └── format.ts
│   ├── App.tsx                   # ルートコンポーネント
│   ├── index.css                 # グローバルスタイル
│   └── main.tsx                  # エントリーポイント
├── tests/                        # テストファイル
│   ├── components/               # コンポーネントテスト
│   └── hooks/                    # フックテスト
├── .env.example                  # 環境変数サンプル
├── index.html                    # HTMLテンプレート
├── package.json                  # 依存関係定義
├── tailwind.config.js            # Tailwind CSS設定
├── tsconfig.json                 # TypeScript設定
├── vite.config.ts                # Vite設定
└── README.md                     # フロントエンド説明
```

### 3.1 フロントエンドディレクトリの役割

| ディレクトリ | 役割 | 配置するファイル |
|-------------|------|-----------------|
| public/ | 静的アセット | favicon、画像など変換不要なファイル |
| src/api/ | API通信層 | Axiosクライアント、API関数 |
| src/components/ | UIコンポーネント | React コンポーネント（.tsx） |
| src/components/common/ | 共通UI部品 | Button、Modal等の汎用コンポーネント |
| src/components/layout/ | レイアウト | ページ共通のレイアウトコンポーネント |
| src/components/[feature]/ | 機能別UI | 特定機能に紐づくコンポーネント |
| src/contexts/ | 状態管理 | React Context定義 |
| src/hooks/ | カスタムフック | 再利用可能なロジック |
| src/pages/ | ページ | ルーティング対象のページコンポーネント |
| src/types/ | 型定義 | TypeScript型、インターフェース |
| src/utils/ | ユーティリティ | フォーマット関数等の汎用処理 |
| tests/ | テスト | テストファイル（*.test.ts, *.test.tsx） |

### 3.2 フロントエンドファイル命名規則

| 種別 | 命名規則 | 例 |
|------|---------|-----|
| コンポーネント | PascalCase.tsx | TaskList.tsx, Button.tsx |
| フック | camelCase.ts (use接頭辞) | useTasks.ts, useTimer.ts |
| Context | PascalCase.tsx | TaskContext.tsx |
| 型定義 | camelCase.ts または index.ts | index.ts |
| ユーティリティ | camelCase.ts | format.ts |
| テスト | 元ファイル名.test.tsx | TaskList.test.tsx |
| 設定ファイル | 小文字 + 拡張子 | vite.config.ts |

## 4. バックエンド構成

```
backend/
├── app/                          # アプリケーションコード
│   ├── api/                      # APIエンドポイント
│   │   ├── __init__.py
│   │   ├── tasks.py
│   │   ├── timer.py
│   │   └── reports.py
│   ├── models/                   # データモデル（SQLModel）
│   │   ├── __init__.py
│   │   ├── task.py
│   │   └── time_entry.py
│   ├── schemas/                  # リクエスト/レスポンススキーマ
│   │   ├── __init__.py
│   │   ├── task.py
│   │   ├── timer.py
│   │   └── report.py
│   ├── services/                 # ビジネスロジック
│   │   ├── __init__.py
│   │   ├── task_service.py
│   │   ├── timer_service.py
│   │   └── report_service.py
│   ├── core/                     # コア機能
│   │   ├── __init__.py
│   │   ├── config.py
│   │   └── database.py
│   └── main.py                   # アプリケーションエントリー
├── tests/                        # テストファイル
│   ├── __init__.py
│   ├── conftest.py               # pytest共通設定
│   ├── test_tasks.py
│   ├── test_timer.py
│   └── test_reports.py
├── .env.example                  # 環境変数サンプル
├── requirements.txt              # 依存関係
└── README.md                     # バックエンド説明
```

### 4.1 バックエンドディレクトリの役割

| ディレクトリ | 役割 | 配置するファイル |
|-------------|------|-----------------|
| app/api/ | APIルーター | FastAPIルーター（エンドポイント定義） |
| app/models/ | データモデル | SQLModelモデル（DB定義） |
| app/schemas/ | スキーマ | Pydanticスキーマ（入出力定義） |
| app/services/ | ビジネスロジック | サービスクラス（ロジック実装） |
| app/core/ | コア機能 | 設定、DB接続等の基盤機能 |
| tests/ | テスト | pytestテストファイル |

### 4.2 バックエンドファイル命名規則

| 種別 | 命名規則 | 例 |
|------|---------|-----|
| APIルーター | 小文字_複数形.py | tasks.py, reports.py |
| モデル | 小文字_単数形.py | task.py, time_entry.py |
| スキーマ | 小文字_単数形.py | task.py, timer.py |
| サービス | 小文字_service.py | task_service.py |
| テスト | test_対象名.py | test_tasks.py |
| 設定 | 小文字.py | config.py, database.py |

### 4.3 バックエンドレイヤー構成

```
リクエスト
    ↓
┌─────────────────────┐
│   api/ (Router)     │  ← HTTPリクエスト/レスポンス処理
│   - エンドポイント定義 │
│   - 入力バリデーション │
└─────────────────────┘
    ↓
┌─────────────────────┐
│ services/ (Service) │  ← ビジネスロジック
│   - データ加工      │
│   - 複合処理        │
└─────────────────────┘
    ↓
┌─────────────────────┐
│  models/ (Model)    │  ← データアクセス
│   - DB操作         │
│   - ORM定義        │
└─────────────────────┘
    ↓
  Database (SQLite)
```

## 5. データディレクトリ構成

```
data/
└── chronowork.db                 # SQLiteデータベース（自動生成）
```

### 5.1 データディレクトリのルール

| ルール | 内容 |
|--------|------|
| Git管理 | .gitignoreで除外（.db ファイル） |
| 作成タイミング | アプリケーション初回起動時に自動生成 |
| バックアップ | ユーザー責任（スコープ外） |

## 6. ドキュメント構成

### 6.1 永続的ドキュメント（docs/）

```
docs/
├── product-requirements.md       # プロダクト要求定義書
├── functional-design.md          # 機能設計書
├── architecture.md               # 技術仕様書
├── repository-structure.md       # リポジトリ構造定義書（本書）
├── development-guidelines.md     # 開発ガイドライン
├── glossary.md                   # ユビキタス言語定義
└── images/                       # 画像ファイル（必要な場合のみ）
```

### 6.2 作業単位のドキュメント（.steering/）

```
.steering/
└── [YYYYMMDD]-[開発タイトル]/
    ├── requirements.md           # 作業の要求内容
    ├── design.md                 # 変更設計
    └── tasklist.md               # タスクリスト
```

## 7. 設定ファイル管理

### 7.1 環境変数ファイル

| ファイル | 役割 | Git管理 |
|---------|------|---------|
| .env.example | 環境変数のテンプレート | ○ 含める |
| .env | 実際の環境変数（ローカル用） | × 除外 |

### 7.2 フロントエンド .env.example

```
# API設定
VITE_API_BASE_URL=http://localhost:8000/api
```

### 7.3 バックエンド .env.example

```
# データベース設定
DATABASE_URL=sqlite:///./data/chronowork.db

# 開発設定
DEBUG=true
```

## 8. Git管理ルール

### 8.1 .gitignore の主要設定

```gitignore
# データベース
data/*.db

# 環境変数
.env
.env.local

# 依存関係
node_modules/
__pycache__/
*.pyc
venv/

# ビルド成果物
frontend/dist/

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db
```

### 8.2 ブランチ戦略

| ブランチ | 用途 |
|---------|------|
| main | 安定版（リリース可能な状態） |
| feature/* | 機能開発 |
| fix/* | バグ修正 |

## 9. ファイル配置のルール

### 9.1 新規ファイル作成時の判断基準

| 質問 | 配置先 |
|------|--------|
| UIコンポーネントか？ | frontend/src/components/[機能名]/ |
| 複数コンポーネントで使う共通UIか？ | frontend/src/components/common/ |
| 再利用可能なロジックか？ | frontend/src/hooks/ |
| ページ全体を構成するか？ | frontend/src/pages/ |
| 型定義か？ | frontend/src/types/ |
| APIエンドポイントか？ | backend/app/api/ |
| DBモデルか？ | backend/app/models/ |
| ビジネスロジックか？ | backend/app/services/ |
| テストか？ | frontend/tests/ または backend/tests/ |

### 9.2 禁止事項

| 禁止事項 | 理由 |
|---------|------|
| ルートディレクトリへのソースコード配置 | 構造の一貫性維持 |
| src/ 直下へのコンポーネント配置 | 適切なカテゴリに分類するため |
| 機能横断的なファイルの乱立 | 依存関係の複雑化防止 |
| テストファイルをソースと同階層に配置 | tests/ フォルダに集約 |

## 10. 拡張時のガイドライン

### 10.1 新機能追加時

1. 機能名を決定（英語、小文字、単数形）
2. 該当するディレクトリにファイルを追加
3. 必要に応じてサブディレクトリを作成

**例: 「タグ機能」を追加する場合**

```
frontend/src/components/tag/
├── TagList.tsx
├── TagItem.tsx
└── TagForm.tsx

backend/app/
├── api/tags.py
├── models/tag.py
├── schemas/tag.py
└── services/tag_service.py
```

### 10.2 共通処理の追加時

- フロントエンド: src/utils/ に追加
- バックエンド: app/core/ に追加
- 複数機能で使う場合のみ共通化する（早すぎる抽象化を避ける）
