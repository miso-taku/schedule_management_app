from sqlmodel import Session, SQLModel, create_engine

from app.core.config import DATABASE_URL

# SQLiteの接続設定
connect_args = {"check_same_thread": False}
engine = create_engine(DATABASE_URL, echo=False, connect_args=connect_args)


def create_db_and_tables() -> None:
    """データベースとテーブルを作成"""
    SQLModel.metadata.create_all(engine)


def get_session():
    """セッションを取得するジェネレータ"""
    with Session(engine) as session:
        yield session
