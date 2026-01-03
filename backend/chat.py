from flask import Blueprint, request, jsonify
from models import Document
import os
import fitz
import requests

chat_bp = Blueprint("chat", __name__)
HF_URL = "https://router.huggingface.co/v1/chat/completions"
API_KEY = os.getenv("HF_API_KEY")

@chat_bp.route("/api/summarize", methods=["POST"])
def summarize():
    data = request.json
    doc_id = data.get("document_id")
    instructions = data.get("instructions", "Summarize this medical report.")

    document = Document.query.get(doc_id)
    if not document:
        return jsonify({"error": "Document not found"}), 404

    pdf_path = document.file_path
    if not os.path.exists(pdf_path):
        return jsonify({"error": "Stored file missing"}), 400

    try:
        doc = fitz.open(pdf_path)
        text = "\n".join([page.get_text() for page in doc])

        if not text.strip():
            return jsonify({"error": "Unable to extract text"}), 400

        payload = {
            "model": "meta-llama/Meta-Llama-3-8B-Instruct",
            "messages": [
                {
                    "role": "system",
                    "content": (
                        "You are a medical report analysis assistant. "
                        "Summarize clearly and factually. Format as:\n"
                        "1) Summary\n2) Key Findings\n3) Risk Level\n4) Recommendations"
                    )
                },
                {
                    "role": "user",
                    "content": f"{instructions}\n\nReport Text:\n{text}"
                }
            ],
            "max_tokens": 400,
            "temperature": 0.3
        }

        headers = {
            "Authorization": f"Bearer {API_KEY}",
            "Content-Type": "application/json",
        }

        response = requests.post(HF_URL, headers=headers, json=payload)

        if response.status_code != 200:
            return jsonify({"error": "HF API error", "details": response.text}), 500


        reply = response.json()["choices"][0]["message"]["content"]
        return jsonify({"summary": reply})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
