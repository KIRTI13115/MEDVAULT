from flask import Blueprint, request, jsonify
from database import db
from models import User
from security import hash_password, verify_password
from flask_jwt_extended import create_access_token
from sqlalchemy.exc import IntegrityError

auth_bp = Blueprint("auth", __name__, url_prefix="/auth")

@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.get_json() or {}
    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not (name and email and password):
        return jsonify({"error": "name, email and password required"}), 400

    if len(password) > 2000:
        return jsonify({"error": "password too long"}), 400

    hashed = hash_password(password)

    user = User(name=name, email=email, password_hash=hashed)
    try:
        db.session.add(user)
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return jsonify({"error": "Email already registered"}), 409

    token = create_access_token(identity=str(user.user_id))
    return jsonify({
    "message": "User created",
    "access_token": token,
    "user": {
        "user_id": str(user.user_id),
        "email": user.email,
        "name": user.name
    }
})


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json() or {}
    email = data.get("email")
    password = data.get("password")
    if not (email and password):
        return jsonify({"error": "email and password required"}), 400

    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({"error": "Invalid credentials"}), 401

    if not verify_password(password, user.password_hash):
        return jsonify({"error": "Invalid credentials"}), 401

    token = create_access_token(identity= str(user.user_id))
    return jsonify({
    "message": "Login successful",
    "access_token": token,
    "user": {
        "user_id": str(user.user_id),
        "email": user.email,
        "name": user.name
    }
})
