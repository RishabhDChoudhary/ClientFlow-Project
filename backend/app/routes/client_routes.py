from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required
from app import db
from app.models.client import Client
from app.utils.helpers import current_user_id, error_response

client_bp = Blueprint("client_bp", __name__)

@client_bp.get("")
@jwt_required()
def get_clients():
    user_id = current_user_id()
    clients = Client.query.filter_by(user_id=user_id).order_by(Client.created_at.desc()).all()
    return jsonify([client.to_dict() for client in clients])

@client_bp.post("")
@jwt_required()
def create_client():
    user_id = current_user_id()
    data = request.get_json() or {}
    client_name = (data.get("clientName") or "").strip()
    business_name = (data.get("businessName") or "").strip()
    email = (data.get("email") or "").strip()
    phone = (data.get("phone") or "").strip()
    industry = (data.get("industry") or "").strip()

    if not all([client_name, business_name, email, phone, industry]):
        return error_response("All client fields are required.")

    client = Client(
        client_name=client_name,
        business_name=business_name,
        email=email,
        phone=phone,
        industry=industry,
        user_id=user_id,
    )
    db.session.add(client)
    db.session.commit()
    return jsonify({"message": "Client created successfully.", "client": client.to_dict()}), 201

@client_bp.put("/<int:client_id>")
@jwt_required()
def update_client(client_id):
    user_id = current_user_id()
    client = Client.query.get_or_404(client_id)
    if client.user_id != user_id:
        return error_response("Unauthorized", 403)

    data = request.get_json() or {}
    client.client_name = (data.get("clientName") or "").strip()
    client.business_name = (data.get("businessName") or "").strip()
    client.email = (data.get("email") or "").strip()
    client.phone = (data.get("phone") or "").strip()
    client.industry = (data.get("industry") or "").strip()

    if not all([client.client_name, client.business_name, client.email, client.phone, client.industry]):
        return error_response("All client fields are required.")

    db.session.commit()
    return jsonify({"message": "Client updated successfully.", "client": client.to_dict()})

@client_bp.delete("/<int:client_id>")
@jwt_required()
def delete_client(client_id):
    user_id = current_user_id()
    client = Client.query.get_or_404(client_id)
    if client.user_id != user_id:
        return error_response("Unauthorized", 403)

    db.session.delete(client)
    db.session.commit()
    return jsonify({"message": "Client deleted successfully."})
