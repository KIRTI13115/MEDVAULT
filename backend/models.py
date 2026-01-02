from datetime import datetime
from database import db

class User(db.Model):
    __tablename__ = "users"
    user_id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password_hash = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    profile = db.relationship("UserProfile", uselist=False, back_populates="user", cascade="all, delete-orphan")
    documents = db.relationship("Document", back_populates="user", cascade="all, delete-orphan")

class UserProfile(db.Model):
    __tablename__ = "user_profile"
    profile_id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.user_id", ondelete="CASCADE"), nullable=False)
    age = db.Column(db.Integer)
    gender = db.Column(db.String(20))
    height = db.Column(db.Float)
    weight = db.Column(db.Float)
    blood_group = db.Column(db.String(10))
    conditions = db.Column(db.Text)
    allergies = db.Column(db.Text)
    medications = db.Column(db.Text)
    lifestyle = db.Column(db.String(50))
    smoking = db.Column(db.Boolean, default=False)
    alcohol = db.Column(db.Boolean, default=False)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = db.relationship("User", back_populates="profile")
    def to_dict(self):
        return {
            "profile_id": self.profile_id,
            "user_id": self.user_id,
            "age": self.age,
            "gender": self.gender,
            "height": self.height,
            "weight": self.weight,
            "blood_group": self.blood_group,
            "conditions": self.conditions,
            "allergies": self.allergies,
            "medications": self.medications,
            "lifestyle": self.lifestyle,
            "smoking": self.smoking,
            "alcohol": self.alcohol,
            "updated_at": self.updated_at
        }

class Document(db.Model):
    __tablename__ = "documents"
    doc_id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.user_id", ondelete="CASCADE"), nullable=False)
    original_name = db.Column(db.String(255))
    file_name = db.Column(db.String(255))
    file_type = db.Column(db.String(50))
    file_path = db.Column(db.Text)
    tag=db.Column(db.String(50))
    uploaded_at = db.Column(db.DateTime, default=datetime.utcnow)
    extracted_text = db.Column(db.Text)
    diagnosis_summary = db.Column(db.Text)

    user = db.relationship("User", back_populates="documents")
