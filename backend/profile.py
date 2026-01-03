from flask import Blueprint, request, jsonify
from database import db
from models import UserProfile, User
from flask_jwt_extended import jwt_required, get_jwt_identity
from flask_cors import cross_origin
from models import User



profile_bp = Blueprint("profile", __name__, url_prefix="/profile")

@profile_bp.route("/update", methods=["POST", "OPTIONS"])
@cross_origin(
    origins="http://localhost:5173",
    allow_headers=["Content-Type", "Authorization"],
    methods=["POST", "OPTIONS"],
    supports_credentials=True
)
@jwt_required()
def update_profile():

    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    user_id = get_jwt_identity()
    data = request.json

    profile = UserProfile.query.filter_by(user_id=user_id).first()

    if not profile:
        profile = UserProfile(user_id=user_id)
        db.session.add(profile)

   
    def yes_no_to_bool(val):
        if isinstance(val, bool):
            return val
        if isinstance(val, str):
            return val.lower() == "yes"
        return False

    for key, value in data.items():
        if key in ["smoking", "alcohol"]:
            setattr(profile, key, yes_no_to_bool(value))
        else:
            setattr(profile, key, value)

    db.session.commit()

    return jsonify({"message": "Profile updated successfully"}), 200

@profile_bp.route("/get", methods=["GET", "OPTIONS"])
@cross_origin(
    origins="http://localhost:5173",
    allow_headers=["Content-Type", "Authorization"],
    methods=["GET", "OPTIONS"],
    supports_credentials=True
)
@jwt_required(optional=True)
def get_profile():

    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    user_id = get_jwt_identity()

   
    if not user_id:
        return jsonify({"profile": {} }), 200

    profile = UserProfile.query.filter_by(user_id=user_id).first()

    if not profile:
        return jsonify({"profile": {} }), 200

    return jsonify({"profile": profile.to_dict()}), 200
