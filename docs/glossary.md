# ユビキタス言語定義

## 1. 概要

本ドキュメントは、Chronoworkプロジェクトで使用する用語を定義します。
開発者間のコミュニケーションおよびコード上の命名において、一貫した用語を使用することを目的とします。

## 2. ドメイン用語

### 2.1 タスク関連

| 日本語 | 英語 | コード上の命名 | 定義 |
|--------|------|---------------|------|
| タスク | Task | `Task`, `task` | 作業の単位。見積もり時間、カテゴリ、優先度などの属性を持つ |
| タスク名 | Title | `title` | タスクを識別するための名称（最大100文字） |
| 見積もり時間 | Estimated Time | `estimatedMinutes`, `estimated_minutes` | タスク完了に必要と予想される時間（分単位） |
| 実績時間 | Actual Time | `actualMinutes`, `actual_minutes` | タスクに実際にかかった時間（分単位）。TimeEntryの合計 |
| ステータス | Status | `status` | タスクの進行状態（未着手/進行中/完了） |
| 締切 | Due Date | `dueDate`, `due_date` | タスクの完了期限日 |
| 完了日時 | Completed At | `completedAt`, `completed_at` | タスクが完了状態になった日時 |

### 2.2 時間計測関連

| 日本語 | 英語 | コード上の命名 | 定義 |
|--------|------|---------------|------|
| タイマー | Timer | `Timer`, `timer` | 作業時間を計測する機能 |
| 時間エントリ | Time Entry | `TimeEntry`, `time_entry` | 1回の計測記録。開始時刻、終了時刻、計測時間を持つ |
| 開始時刻 | Started At | `startedAt`, `started_at` | 計測を開始した日時 |
| 終了時刻 | Ended At | `endedAt`, `ended_at` | 計測を終了した日時 |
| 計測時間 | Duration | `durationMinutes`, `duration_minutes` | 1回の計測で記録された時間（分単位） |
| 計測中 | Running | `isRunning`, `is_running` | タイマーが動作中であることを示すフラグ |
| 経過時間 | Elapsed Time | `elapsedSeconds` | 計測開始からの経過時間（秒単位、表示用） |

### 2.3 分類関連

| 日本語 | 英語 | コード上の命名 | 定義 |
|--------|------|---------------|------|
| カテゴリ | Category | `category` | タスクの作業種別（企画、設計、実装など） |
| 優先度 | Priority | `priority` | タスクの重要度（高/中/低） |

### 2.4 分析・レポート関連

| 日本語 | 英語 | コード上の命名 | 定義 |
|--------|------|---------------|------|
| 見積もり精度 | Accuracy | `accuracy` | 実績時間÷見積もり時間。見積もりの正確さを示す指標 |
| 週次レポート | Weekly Report | `WeeklyReport`, `weekly_report` | 週単位の作業時間集計 |
| 週の開始日 | Week Start | `weekStart`, `week_start` | 集計対象週の月曜日 |
| 週の終了日 | Week End | `weekEnd`, `week_end` | 集計対象週の日曜日 |
| 総作業時間 | Total Minutes | `totalMinutes`, `total_minutes` | 期間内の全作業時間の合計 |
| 割合 | Percentage | `percentage` | 全体に対する比率（%） |

## 3. ステータス値

### 3.1 タスクステータス

| 日本語 | 英語 | コード値 | 定義 |
|--------|------|---------|------|
| 未着手 | Not Started | `not_started` | タスクの作業を開始していない状態 |
| 進行中 | In Progress | `in_progress` | タスクの作業中（タイマー稼働中を含む） |
| 完了 | Completed | `completed` | タスクの作業が完了した状態 |

### 3.2 優先度

| 日本語 | 英語 | コード値 | 定義 |
|--------|------|---------|------|
| 高 | High | `high` | 最優先で対応すべきタスク |
| 中 | Medium | `medium` | 通常の優先度（デフォルト） |
| 低 | Low | `low` | 余裕があるときに対応するタスク |

### 3.3 カテゴリ

| 日本語 | 英語 | コード値 | 定義 |
|--------|------|---------|------|
| 企画 | Planning | `planning` | 要件定義、企画立案 |
| 設計 | Design | `design` | アーキテクチャ設計、詳細設計 |
| 実装 | Implementation | `implementation` | コーディング、実装作業 |
| テスト | Testing | `testing` | テスト作成、テスト実行 |
| レビュー | Review | `review` | コードレビュー、ドキュメントレビュー |
| デバッグ | Debugging | `debugging` | バグ調査、修正作業 |
| 調査 | Research | `research` | 技術調査、リサーチ |
| 運用 | Operation | `operation` | デプロイ、監視、保守作業 |
| 会議 | Meeting | `meeting` | ミーティング、打ち合わせ |
| その他 | Other | `other` | 上記に該当しない作業 |

## 4. UI/UX用語

### 4.1 画面・コンポーネント

| 日本語 | 英語 | コード上の命名 | 定義 |
|--------|------|---------------|------|
| タスク一覧 | Task List | `TaskList`, `TaskListPage` | 未完了タスクを一覧表示する画面 |
| 完了タスク | Completed Tasks | `CompletedTaskList`, `CompletedTaskPage` | 完了済みタスクを一覧表示する画面 |
| 週次レポート | Weekly Report | `WeeklyReport`, `ReportPage` | 週単位の集計を表示する画面 |
| タスク作成モーダル | Task Create Modal | `TaskModal` | 新規タスク作成用のモーダルダイアログ |
| タスク編集モーダル | Task Edit Modal | `TaskModal` | 既存タスク編集用のモーダルダイアログ |
| サイドバー | Sidebar | `Sidebar` | 画面左側のナビゲーション |
| ヘッダー | Header | `Header` | 画面上部のアプリ名表示エリア |

### 4.2 UI要素

| 日本語 | 英語 | コード上の命名 | 定義 |
|--------|------|---------------|------|
| バッジ | Badge | `Badge` | カテゴリや優先度を表示するラベル |
| ボタン | Button | `Button` | クリック可能な操作ボタン |
| モーダル | Modal | `Modal` | 画面上に重ねて表示するダイアログ |
| 確認ダイアログ | Confirm Dialog | `ConfirmDialog` | 削除などの確認を求めるダイアログ |
| タイマーボタン | Timer Button | `TimerButton` | タイマー開始/停止を行うボタン |
| トースト | Toast | `toast` | 一時的な通知メッセージ |
| フォーム | Form | `TaskForm` | 入力項目をまとめたUI |

### 4.3 操作

| 日本語 | 英語 | コード上の命名 | 定義 |
|--------|------|---------------|------|
| 作成 | Create | `create`, `handleCreate` | 新しいタスクを作成する |
| 編集 | Edit / Update | `update`, `handleUpdate` | 既存タスクを変更する |
| 削除 | Delete | `delete`, `handleDelete` | タスクを削除する |
| 開始 | Start | `start`, `handleStart` | タイマー計測を開始する |
| 停止 | Stop | `stop`, `handleStop` | タイマー計測を停止する |
| 保存 | Save | `save`, `handleSave` | 変更内容を保存する |
| キャンセル | Cancel | `cancel`, `handleCancel` | 操作を取り消す |

## 5. 技術用語

### 5.1 アーキテクチャ

| 日本語 | 英語 | 定義 |
|--------|------|------|
| フロントエンド | Frontend | ブラウザで動作するUI部分（React） |
| バックエンド | Backend | サーバーで動作するAPI部分（FastAPI） |
| データベース | Database | データを永続化するストレージ（SQLite） |
| API | API | フロントエンドとバックエンド間の通信インターフェース |
| エンドポイント | Endpoint | APIの個別のURLパス |

### 5.2 設計パターン

| 日本語 | 英語 | コード上の命名 | 定義 |
|--------|------|---------------|------|
| ルーター | Router | `router` | APIエンドポイントのルーティング定義 |
| サービス | Service | `*_service`, `*Service` | ビジネスロジックを実装するレイヤー |
| モデル | Model | `Task`, `TimeEntry` | データベーステーブルに対応するクラス |
| スキーマ | Schema | `TaskCreate`, `TaskResponse` | リクエスト/レスポンスの型定義 |
| コンテキスト | Context | `TaskContext` | Reactの状態共有メカニズム |
| フック | Hook | `use*` | Reactの再利用可能なロジック |

## 6. 計算式・ロジック

### 6.1 見積もり精度の計算

```
精度（accuracy） = 実績時間（actual_minutes） ÷ 見積もり時間（estimated_minutes）
```

| 精度 | 意味 |
|------|------|
| accuracy > 1.0 | 過小見積もり（予想より時間がかかった） |
| accuracy = 1.0 | 見積もり通り |
| accuracy < 1.0 | 過大見積もり（予想より早く完了） |

### 6.2 計測時間の計算

```
計測時間（duration_minutes） = (終了時刻 - 開始時刻) の分数（秒以下切り捨て）
実績時間（actual_minutes） = 該当タスクの全TimeEntryのduration_minutesの合計
```

### 6.3 週の判定

```
週の開始 = 対象日を含む週の月曜日
週の終了 = 対象日を含む週の日曜日
```

## 7. 命名の一貫性ルール

### 7.1 単数形・複数形

| 用途 | 規則 | 例 |
|------|------|-----|
| モデル/型定義 | 単数形 | `Task`, `TimeEntry` |
| コレクション変数 | 複数形 | `tasks`, `timeEntries` |
| APIパス（一覧） | 複数形 | `/api/tasks` |
| APIパス（単体） | 複数形 + ID | `/api/tasks/{id}` |
| テーブル名 | 単数形 | `task`, `time_entry` |

### 7.2 略語

| 略語 | 正式名 | 使用可否 |
|------|--------|---------|
| id | identifier | ✅ 使用可 |
| db | database | ✅ 使用可 |
| api | application programming interface | ✅ 使用可 |
| btn | button | ❌ 使用不可（buttonと書く） |
| msg | message | ❌ 使用不可（messageと書く） |
| est | estimated | ❌ 使用不可（estimatedと書く） |

### 7.3 接頭辞・接尾辞

| パターン | 用途 | 例 |
|---------|------|-----|
| `is*` | 真偽値 | `isRunning`, `isLoading`, `isCompleted` |
| `has*` | 存在確認 | `hasError`, `hasDueDate` |
| `can*` | 可否判定 | `canDelete`, `canStart` |
| `handle*` | イベントハンドラ | `handleClick`, `handleSubmit` |
| `on*` | コールバックProps | `onClick`, `onSubmit`, `onStart` |
| `*At` | 日時 | `createdAt`, `startedAt` |
| `*Date` | 日付 | `dueDate`, `completedDate` |
| `*Minutes` | 分数 | `estimatedMinutes`, `durationMinutes` |
| `*Seconds` | 秒数 | `elapsedSeconds` |
| `*List` | 一覧コンポーネント | `TaskList`, `CompletedTaskList` |
| `*Item` | 個別要素コンポーネント | `TaskItem` |
| `*Form` | フォームコンポーネント | `TaskForm` |
| `*Modal` | モーダルコンポーネント | `TaskModal` |
| `*Page` | ページコンポーネント | `TaskListPage`, `ReportPage` |
| `*Service` | サービスクラス | `TaskService`, `TimerService` |
| `*Response` | レスポンススキーマ | `TaskResponse`, `TaskListResponse` |
| `*Create` | 作成用スキーマ | `TaskCreate` |
| `*Update` | 更新用スキーマ | `TaskUpdate` |
