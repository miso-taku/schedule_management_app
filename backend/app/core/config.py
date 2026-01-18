import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()

# プロジェクトルートディレクトリ
BASE_DIR = Path(__file__).resolve().parent.parent.parent.parent

# データベース設定
DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{BASE_DIR}/data/chronowork.db")

# デバッグモード
DEBUG = os.getenv("DEBUG", "true").lower() == "true"

# CORS設定
CORS_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
