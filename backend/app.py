from flask import Flask, jsonify
from config import Config
from database import db
from flask_jwt_extended import JWTManager
from flask_cors import CORS
import os
from flask import request
from datetime import timedelta
from chat import chat_bp
from flask import send_from_directory


def create_app():
    
    app = Flask(__name__)
    app.config["PROPAGATE_EXCEPTIONS"] = True
    app.config["DEBUG"] = True
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(days=7)


    app.config.from_object(Config)
    CORS(app, resources={
    r"/*": {
        "origins": ["http://localhost:5173"],
        "methods": ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"],
        "supports_credentials": True
    }
})
  
    os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)
    db.init_app(app)
    jwt = JWTManager(app)

    @jwt.unauthorized_loader
    def unauthorized(reason):
        print("JWT UNAUTHORIZED:", reason)
        return jsonify({"error": "missing or invalid token", "detail": reason}), 401

    @jwt.invalid_token_loader
    def invalid(reason):
        print("JWT INVALID:", reason)
        return jsonify({"error": "invalid token", "detail": reason}), 422

    @jwt.expired_token_loader
    def expired(jwt_header, jwt_payload):
        print("JWT EXPIRED")
        return jsonify({"error": "token expired"}), 401


    from auth import auth_bp
    from profile import profile_bp
    from documents import docs_bp
    app.register_blueprint(auth_bp)
    app.register_blueprint(profile_bp)
    app.register_blueprint(docs_bp)
    app.register_blueprint(chat_bp)
    

    @app.route("/health")
    def health():
        return jsonify({"status": "ok"})
    
    
    @app.route("/uploads/<path:filename>")
    def serve_file(filename):
     return send_from_directory("uploads", filename)



    return app

if __name__ == "__main__":
    app = create_app()
    
    with app.app_context():
        db.create_all()
        
    app.run(debug=True, port=5000)
