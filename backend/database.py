
import sqlite3
from pathlib import Path
import os

DB_NAME = Path(
    os.getenv(
        "DB_PATH",
        str(Path(__file__).resolve().parent / "wishes.db")
    )
)

DB_NAME.parent.mkdir(parents=True, exist_ok=True)

def get_connection():
    connection = sqlite3.connect(DB_NAME)
    connection.row_factory = sqlite3.Row

    return connection


def init_db():
    connection = get_connection()

    try:
        cursor = connection.cursor()

        cursor.execute("""
            CREATE TABLE IF NOT EXISTS wishes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                letter TEXT NOT NULL,
                star_x REAL NOT NULL,
                star_y REAL NOT NULL,
                star_color TEXT NOT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            )
        """)

        connection.commit()

    finally:
        connection.close()


if __name__ == "__main__":
    init_db()
    print("Database created successfully!")
