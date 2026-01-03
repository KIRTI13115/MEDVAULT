
from flask import Blueprint, request, current_app, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, Document
from utils import allowed_file, save_file
import os

docs_bp = Blueprint("docs", __name__, url_prefix="/documents")

@docs_bp.post("/upload")
@jwt_required()
def upload_doc():
    identity = get_jwt_identity(); user_id = identity.get("user_id")
    if "file" not in request.files:
        return jsonify({"error": "No file part"}), 400
    f = request.files["file"]
    tag = request.form.get("tag")
    if f.filename == "":
        return jsonify({"error": "No selected file"}), 400
    if not allowed_file(f.filename):
        return jsonify({"error": "File type not allowed"}), 400

    original, stored, path = save_file(current_app.config["UPLOAD_FOLDER"], f)
    doc = Document(user_id=user_id, original_name=original, stored_name=stored, file_type=f.mimetype, file_path=path, tag=tag)
    db.session.add(doc)
    db.session.commit()
    return jsonify({"message": "Uploaded", "doc_id": doc.doc_id}), 201

@docs_bp.get("/list")
@jwt_required()
def list_docs():
    identity = get_jwt_identity(); user_id = identity.get("user_id")
    docs = Document.query.filter_by(user_id=user_id).order_by(Document.uploaded_at.desc()).all()
    out = []
    for d in docs:
        out.append({
            "doc_id": d.doc_id,
            "original_name": d.original_name,
            "stored_name": d.stored_name,
            "file_type": d.file_type,
            "file_path": d.file_path,
            "tag": d.tag,
            "uploaded_at": d.uploaded_at.isoformat()
        })
    return jsonify({"documents": out})
