import getpass
import os

from dotenv import load_dotenv
load_dotenv("shree.env")
import mysql.connector
from flask_bcrypt import Bcrypt

bcrypt = Bcrypt()


def main():
    conn = mysql.connector.connect(
        host=os.environ.get("DB_HOST", "localhost"),
        user=os.environ.get("DB_USER", "root"),
        password=os.environ.get("DB_PASSWORD"),
        database=os.environ.get("DB_NAME", "firewall"),
    )
    cursor = conn.cursor()

    username = input("Admin username: ").strip()
    password = getpass.getpass("Admin password: ")
    if len(password) < 6:
        print("Password must be at least 6 characters.")
        return

    pw_hash = bcrypt.generate_password_hash(password).decode("utf-8")

    try:
        cursor.execute(
            "INSERT INTO users (username, password_hash, role) VALUES (%s, %s, 'admin')",
            (username, pw_hash),
        )
        conn.commit()
        print(f"Admin account '{username}' created.")
    except mysql.connector.IntegrityError:
        print(f"Username '{username}' already exists.")
    finally:
        cursor.close()
        conn.close()


if __name__ == "__main__":
    main()