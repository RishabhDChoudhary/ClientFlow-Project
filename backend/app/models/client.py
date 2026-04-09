from datetime import datetime
from app import db

class Client(db.Model):
    __tablename__ = "clients"

    id = db.Column(db.Integer, primary_key=True)
    client_name = db.Column(db.String(120), nullable=False)
    business_name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(255), nullable=False)
    phone = db.Column(db.String(30), nullable=False)
    industry = db.Column(db.String(80), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)

    projects = db.relationship("Project", backref="client", cascade="all, delete-orphan", lazy=True)

    def to_dict(self):
        return {
            "id": self.id,
            "clientName": self.client_name,
            "businessName": self.business_name,
            "email": self.email,
            "phone": self.phone,
            "industry": self.industry,
            "createdAt": self.created_at.isoformat(),
            "userId": self.user_id,
        }
