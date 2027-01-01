"""
Firewall Turret - backend API

Serves batches of question/answer sets for the game and stores/retrieves
high scores from MySQL.

Run:
    pip install -r requirements.txt
    export DB_HOST=localhost DB_USER=root DB_PASSWORD=yourpassword DB_NAME=firewall_turret
    python app.py
"""

import os
import re
from functools import wraps
from dotenv import load_dotenv
load_dotenv("shree.env")
import mysql.connector
from flask import Flask, jsonify, request,session
from flask_bcrypt import Bcrypt
from flask_cors import CORS
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

app = Flask(__name__)
app.secret_key=os.environ.get("SECRET_KEY","dev-only-change-me")
CORS(app, supports_credentials=True) 
bcrypt=Bcrypt(app)

limiter=Limiter(get_remote_address,app=app,default_limits=[])

app.config.update(
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
)
 # allow the frontend (served separately) to call this API
EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
PHONE_RE = re.compile(r"^\+?[0-9\s-]{7,15}$")

def get_db_connection():
    return mysql.connector.connect(
        host=os.environ.get("DB_HOST", "localhost"),
        user=os.environ.get("DB_USER", "root"),
        password=os.environ.get("DB_PASSWORD"),
        database=os.environ.get("DB_NAME", "firewall"),

    )

def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        if "user_id" not in session:
            return jsonify({"error":"login required"}),401
        if session.get("role")!="admin":
            return jsonify({"error":"admin access required"}),403
        return fn(*args,**kwargs)
    return wrapper


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})

@app.route("/api/register",methods=["POST"])
def register():
    """Self-serve signup. Accepts EITHER an email OR a phone number as the
    login identifier (user's choice) plus a display username and password.
    Always creates a 'user' account — admins are only ever created via
    seed_admin.py, never through this public endpoint."""
    data = request.get_json(force=True) or {}

    username = (data.get("username") or "").strip()[:64]
    password = data.get("password") or ""
    identifier_type = (data.get("identifier_type") or "").strip().lower()
    identifier = (data.get("identifier") or "").strip()

    if len(username) < 3:
        return jsonify({"error": "username must be 3+ chars"}), 400
    if len(password) < 6:
        return jsonify({"error": "password must be 6+ chars"}), 400
    if identifier_type not in ("email", "phone"):
        return jsonify({"error": "identifier_type must be 'email' or 'phone'"}), 400
    if not identifier:
        return jsonify({"error": f"{identifier_type} is required"}), 400

    if identifier_type == "email":
        if not EMAIL_RE.match(identifier):
            return jsonify({"error": "enter a valid email address"}), 400
        email, phone = identifier.lower(), None
    else:
        if not PHONE_RE.match(identifier):
            return jsonify({"error": "enter a valid phone number"}), 400
        email, phone = None, identifier

    pw_hash = bcrypt.generate_password_hash(password).decode("utf-8")

    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            "INSERT INTO users (username,email,phone, password_hash, role)" "VALUES (%s, %s,%s,%s,%s)",
            (username,email,phone, pw_hash,"user"),
           )
        conn.commit()
        new_id = cursor.lastrowid
    except mysql.connector.IntegrityError:
        return jsonify({"error": f"{identifier_type}or username already taken"}), 409
    finally:
        cursor.close()
        conn.close()

    session["user_id"] = new_id
    session["username"] = username
    session["role"] = "user"
    return jsonify({"id": new_id, "username": username, "role": "user"}), 201


@app.route("/api/login", methods=["POST"])
@limiter.limit("10 per minute")
def login():
    """Log in with an email OR a phone number — whichever the user registered
    with. The frontend sends identifier_type so we know which column to check."""
    data = request.get_json(force=True) or {}
    identifier_type = (data.get("identifier_type") or "").strip().lower()
    identifier = (data.get("identifier") or "").strip()
    password = data.get("password") or ""

    if not identifier:
        return jsonify({"error": f"enter your {identifier_type or 'identifier'}"}), 400

    if identifier_type not in ("email", "phone"):
        identifier_type = "email" if "@" in identifier else "phone"

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    lookup_email = identifier.lower()
    clean_digits = re.sub(r"\D", "", identifier)
    phone_candidates = [identifier, identifier.replace(" ", "").replace("-", "")]
    if clean_digits:
        phone_candidates.append(clean_digits)
        if len(clean_digits) >= 10:
            phone_candidates.append(clean_digits[-10:])
    phone_candidates = list(dict.fromkeys(phone_candidates))

    user = None
    if identifier_type == "phone":
        placeholders = ", ".join(["%s"] * len(phone_candidates))
        cursor.execute(
            f"SELECT id, username, password_hash, role FROM users WHERE phone IN ({placeholders})",
            tuple(phone_candidates),
        )
        user = cursor.fetchone()
        if not user and "@" in identifier:
            cursor.execute(
                "SELECT id, username, password_hash, role FROM users WHERE email = %s",
                (lookup_email,),
            )
            user = cursor.fetchone()
    else:
        cursor.execute(
            "SELECT id, username, password_hash, role FROM users WHERE email = %s",
            (lookup_email,),
        )
        user = cursor.fetchone()
        if not user and phone_candidates:
            placeholders = ", ".join(["%s"] * len(phone_candidates))
            cursor.execute(
                f"SELECT id, username, password_hash, role FROM users WHERE phone IN ({placeholders})",
                tuple(phone_candidates),
            )
            user = cursor.fetchone()

    cursor.close()
    conn.close()

    if not user or not bcrypt.check_password_hash(user["password_hash"], password):
        return jsonify({"error": "invalid credentials"}), 401

    session["user_id"] = user["id"]
    session["username"] = user["username"]
    session["role"] = user["role"]
    return jsonify({"id": user["id"], "username": user["username"], "role": user["role"]}), 200

@app.route("/api/forgot-password", methods=["POST"])
@limiter.limit("5 per minute")
def forgot_password():
    data = request.get_json(force=True) or {}
    identifier_type = (data.get("identifier_type") or "").strip().lower()
    identifier = (data.get("identifier") or "").strip()
    new_password = data.get("new_password") or ""

    if not identifier:
        return jsonify({"error": f"enter your {identifier_type or 'identifier'}"}), 400
    if len(new_password) < 6:
        return jsonify({"error": "password must be 6+ chars"}), 400

    if identifier_type not in ("email", "phone"):
        identifier_type = "email" if "@" in identifier else "phone"

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    lookup_email = identifier.lower()
    clean_digits = re.sub(r"\D", "", identifier)
    phone_candidates = [identifier, identifier.replace(" ", "").replace("-", "")]
    if clean_digits:
        phone_candidates.append(clean_digits)
        if len(clean_digits) >= 10:
            phone_candidates.append(clean_digits[-10:])
    phone_candidates = list(dict.fromkeys(phone_candidates))

    user = None
    if identifier_type == "phone":
        placeholders = ", ".join(["%s"] * len(phone_candidates))
        cursor.execute(f"SELECT id FROM users WHERE phone IN ({placeholders})", tuple(phone_candidates))
        user = cursor.fetchone()
        if not user and "@" in identifier:
            cursor.execute("SELECT id FROM users WHERE email = %s", (lookup_email,))
            user = cursor.fetchone()
    else:
        cursor.execute("SELECT id FROM users WHERE email = %s", (lookup_email,))
        user = cursor.fetchone()
        if not user and phone_candidates:
            placeholders = ", ".join(["%s"] * len(phone_candidates))
            cursor.execute(f"SELECT id FROM users WHERE phone IN ({placeholders})", tuple(phone_candidates))
            user = cursor.fetchone()

    if not user:
        cursor.close()
        conn.close()
        return jsonify({"error": f"no account found with that {identifier_type}"}), 404

    pw_hash = bcrypt.generate_password_hash(new_password).decode("utf-8")
    cursor.execute("UPDATE users SET password_hash=%s WHERE id=%s", (pw_hash, user["id"]))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({"status": "password updated"})


@app.route("/api/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({"status": "logged out"})


@app.route("/api/me", methods=["GET"])
def me():
    if "user_id" not in session:
        return jsonify({"error": "not logged in"}), 401
    return jsonify({
        "id": session["user_id"],
        "username": session["username"],
        "role": session["role"],
    })


@app.route("/api/questions", methods=["GET"])
def get_questions():
    level=request.args.get("level",type=int)
    if not level:
        return jsonify({"error":"level is required"}),400
    conn=get_db_connection()
    cursor=conn.cursor(dictionary=True)

    cursor.execute(
        "SELECT id,question_text FROM questions WHERE level=%s ORDER BY RAND()",(level,),

    )
    questions=cursor.fetchall()

    result=[]
    for q in questions:
        cursor.execute(
            "SELECT id,answer_text,is_correct FROM answers WHERE question_id=%s",(q["id"],),

        )
        answers=cursor.fetchall()
        result.append(
                {
                    "id":q["id"],
                    "question":q["question_text"],
                    "answers":[
                        {"id":a["id"],"text":a["answer_text"],"correct":bool(a["is_correct"])}
                         for a in answers
                    ],
                }
        )

    cursor.close()
    conn.close()
    return jsonify(result)


@app.route("/api/scores", methods=["GET"])
def get_scores():
    """Top 10 public leaderboard entries."""
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute(
        """SELECT player_name,
                  MAX(score) AS score,
                  MAX(wave_reached) AS wave_reached,
                  MAX(created_at) AS created_at
           FROM scores
           GROUP BY player_name
           ORDER BY score DESC, wave_reached DESC, created_at DESC LIMIT 10"""
        
    )
    scores = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(scores)


@app.route("/api/scores", methods=["POST"])
def submit_score():
    data = request.get_json(force=True)
    score = int(data.get("score", 0))
    wave_reached = int(data.get("wave_reached", 1))

    if score < 0 or wave_reached < 1:
        return jsonify({"error": "invalid score data"}), 400

    user_id=session.get("user_id")
    player_name=session.get("username")or (data.get("player_name") or "anon").strip()[:64]

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO scores (user_id,player_name, score, wave_reached) VALUES (%s, %s, %s,%s)",
        (user_id,player_name, score, wave_reached),
    )
    conn.commit()
    new_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return jsonify({"id": new_id, "player_name": player_name, "score": score}), 201


@app.route("/api/admin/users", methods=["GET"])
@admin_required
def admin_users():
    """Every registered user, their id, best score, and highest level completed."""
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute(
        """
        SELECT
            u.id,
            u.username,
            u.role,
            COALESCE(MAX(s.wave_reached), 0) AS levels_completed,
            COALESCE(MAX(s.score), 0)        AS best_score,
            COUNT(s.id)                      AS games_played
        FROM users u
        LEFT JOIN scores s ON s.player_name=u.username
        GROUP BY u.id, u.username, u.role
        ORDER BY u.username
        """
    )
    rows = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(rows)
from flask import send_from_directory

from flask import send_from_directory

@app.route("/")
def home():
    return send_from_directory(".", "index3.html")

@app.route("/<path:filename>")
def static_files(filename):
    return send_from_directory(".", filename)

if __name__ == "__main__":
    app.run(debug=True, port=5000)

