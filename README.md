# Chronowork

開発者向けタスク・時間管理アプリケーション。見積もり精度の向上と振り返りを支援します。

## 概要

Chronoworkは、タスクの見積もり時間と実績時間を記録・比較することで、自分の時間感覚を数値で理解し、見積もり精度を継続的に改善できる個人向けツールです。

### 主な機能

- タスク管理（CRUD）
- タイマーによる作業時間計測
- 見積もり vs 実績の精度分析
- 週次レポート（カテゴリ別作業時間集計）

## 技術スタック

| レイヤー | 技術 |
|----------|------|
| フロントエンド | React 18 + TypeScript + Vite |
| スタイリング | Tailwind CSS |
| バックエンド | FastAPI + SQLModel |
| データベース | SQLite |

## プロジェクト構成

```
schedule_management_app/
├── frontend/          # Reactアプリケーション（未作成）
├── backend/           # FastAPIアプリケーション（未作成）
├── data/              # SQLiteデータベースファイル
├── docs/              # 設計ドキュメント
│   ├── product-requirements.md   # プロダクト要求定義書
│   ├── functional-design.md      # 機能設計書
│   └── architecture.md           # 技術仕様書
├── .steering/         # 作業単位のドキュメント
├── ai_review/         # AIレビュー結果
├── QA/                # Q&A記録
└── CLAUDE.md          # プロジェクトルール
```

## ドキュメント

### 設計ドキュメント（docs/）

| ドキュメント | 内容 |
|--------------|------|
| [product-requirements.md](docs/product-requirements.md) | プロダクト要求定義書 |
| [functional-design.md](docs/functional-design.md) | 機能設計書（画面設計、API設計、データモデル） |
| [architecture.md](docs/architecture.md) | 技術仕様書（技術スタック、ディレクトリ構成） |

### 残りの設計ドキュメント（未作成）

- repository-structure.md - リポジトリ構造定義書
- development-guidelines.md - 開発ガイドライン
- glossary.md - ユビキタス言語定義

## 開発状況

### 完了

- [x] プロダクト要求定義書（PRD）
- [x] 機能設計書（FDD）
- [x] 技術仕様書（Architecture）
- [x] 各ドキュメントのAIレビュー

### 次のステップ

1. リポジトリ構造定義書の作成
2. 開発ガイドラインの作成
3. ユビキタス言語定義の作成
4. 環境セットアップ
5. 実装開始

## セットアップ（予定）

### フロントエンド

```bash
cd frontend
npm install
npm run dev
# http://localhost:5173 でアクセス
```

### バックエンド

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
# http://localhost:8000/docs でSwagger UI
```

## ライセンス

Private（個人利用）
