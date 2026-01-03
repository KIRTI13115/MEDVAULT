from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import db
from models import Document
from utils import allowed_file, save_file

docs_bp = Blueprint("documents", __name__, url_prefix="/documents")
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "pdf",}

def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

@docs_bp.route("/upload", methods=["POST"])
@jwt_required()
def upload_doc():
    user_id = int(get_jwt_identity())


    if "file" not in request.files:
        return jsonify({"error": "No file part"}), 400
    file = request.files["file"]
    tag = request.form.get("tag")

    if file.filename == "":
        return jsonify({"error": "No selected file"}), 400
    if not allowed_file(file.filename):
        return jsonify({"error": "File type not allowed"}), 400

    filename_on_disk, path = save_file(file)
    doc = Document(user_id=user_id, original_name=file.filename, file_name=filename_on_disk, file_type=file.mimetype, file_path=path, tag=tag)
    db.session.add(doc)
    db.session.commit()

    return jsonify({"message": "File uploaded", "document": {"doc_id": doc.doc_id, "original_name": doc.original_name}}), 201

@docs_bp.route("/list", methods=["GET"])
@jwt_required()
def list_docs():
    user_id = int(get_jwt_identity())

    docs = Document.query.filter_by(user_id=user_id).order_by(Document.uploaded_at.desc()).all()
    results = []
    for d in docs:
        results.append({
            "doc_id": d.doc_id,
            "original_name": d.original_name,
            "file_name": d.file_name,
            "file_type": d.file_type,
            "file_path": d.file_path,
            "uploaded_at": d.uploaded_at.isoformat()
        })
    return jsonify({"documents": results})
