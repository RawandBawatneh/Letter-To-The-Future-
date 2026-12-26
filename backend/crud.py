
import random

from database import get_connection


STAR_COLORS = [
    "#e8c477",
    "#b69cff",
    "#93c5fd",
    "#f8f5ff",
    "#f9a8d4"
]


def create_wish(name, letter):
    star_x = round(random.uniform(5, 95), 2)
    star_y = round(random.uniform(5, 95), 2)
    star_color = random.choice(STAR_COLORS)

    connection = get_connection()

    try:
        cursor = connection.cursor()

        cursor.execute("""
            INSERT INTO wishes (
                name,
                letter,
                star_x,
                star_y,
                star_color
            )
            VALUES (?, ?, ?, ?, ?)
        """, (
            name,
            letter,
            star_x,
            star_y,
            star_color
        ))

        wish_id = cursor.lastrowid

        connection.commit()

        cursor.execute("""
            SELECT id, star_x, star_y,
                   star_color, created_at
            FROM wishes
            WHERE id = ?
        """, (wish_id,))

        wish = cursor.fetchone()

        return dict(wish)

    finally:
        connection.close()


def get_all_wishes():
    connection = get_connection()

    try:
        cursor = connection.cursor()

        cursor.execute("""
            SELECT id, star_x, star_y,
                   star_color, created_at
            FROM wishes
            ORDER BY id DESC
        """)

        wishes = cursor.fetchall()

        return [dict(wish) for wish in wishes]

    finally:
        connection.close()
