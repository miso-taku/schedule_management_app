from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import api_router
from app.core.config import CORS_ORIGINS, DEBUG
from app.core.database import create_db_and_tables


@asynccontextmanager
async def lifespan(app: FastAPI):
    """アプリケーションのライフサイクル管理"""
    # 起動時: データベースとテーブルを作成
    create_db_and_tables()
    yield
    # 終了時: 特になし


app = FastAPI(
    title="Chronowork API",
    description="タスク・時間管理アプリケーションのAPI",
    version="1.0.0",
    debug=DEBUG,
    lifespan=lifespan,
)

# CORS設定
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ルーター登録
app.include_router(api_router)


@app.get("/")
def root():
    """ルートエンドポイント"""
    return {"message": "Chronowork API", "version": "1.0.0"}


@app.get("/health")
def health_check():
    """ヘルスチェック"""
    return {"status": "ok"}
