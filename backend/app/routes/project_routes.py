from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required
from app import db
from app.models.client import Client
from app.models.project import Project
from app.utils.helpers import current_user_id, error_response, parse_date

project_bp = Blueprint("project_bp", __name__)
VALID_STATUSES = {"planning", "active", "completed"}

@project_bp.get("")
@jwt_required()
def get_projects():
    user_id = current_user_id()
    projects = Project.query.filter_by(user_id=user_id).order_by(Project.created_at.desc()).all()
    return jsonify([project.to_dict() for project in projects])

@project_bp.post("")
@jwt_required()
def create_project():
    user_id = current_user_id()
    data = request.get_json() or {}
    title = (data.get("title") or "").strip()
    description = (data.get("description") or "").strip()
    status = (data.get("status") or "planning").strip()
    deadline = data.get("deadline") or ""
    budget = data.get("budget") or 0
    client_id = data.get("clientId")

    if not title or not description or not client_id:
        return error_response("Title, description, and client are required.")
    if status not in VALID_STATUSES:
        return error_response("Invalid project status.")

    client = Client.query.get(client_id)
    if client is None or client.user_id != user_id:
        return error_response("Invalid client.", 403)

    project = Project(
        title=title,
        description=description,
        status=status,
        deadline=parse_date(deadline) if deadline else None,
        budget=float(budget or 0),
        client_id=client_id,
        user_id=user_id,
    )
    db.session.add(project)
    db.session.commit()
    return jsonify({"message": "Project created successfully.", "project": project.to_dict()}), 201

@project_bp.put("/<int:project_id>")
@jwt_required()
def update_project(project_id):
    user_id = current_user_id()
    project = Project.query.get_or_404(project_id)
    if project.user_id != user_id:
        return error_response("Unauthorized", 403)

    data = request.get_json() or {}
    title = (data.get("title") or "").strip()
    description = (data.get("description") or "").strip()
    status = (data.get("status") or "planning").strip()
    deadline = data.get("deadline") or ""
    budget = data.get("budget") or 0
    client_id = data.get("clientId")

    if not title or not description or not client_id:
        return error_response("Title, description, and client are required.")
    if status not in VALID_STATUSES:
        return error_response("Invalid project status.")

    client = Client.query.get(client_id)
    if client is None or client.user_id != user_id:
        return error_response("Invalid client.", 403)

    project.title = title
    project.description = description
    project.status = status
    project.deadline = parse_date(deadline) if deadline else None
    project.budget = float(budget or 0)
    project.client_id = client_id
    db.session.commit()
    return jsonify({"message": "Project updated successfully.", "project": project.to_dict()})

@project_bp.delete("/<int:project_id>")
@jwt_required()
def delete_project(project_id):
    user_id = current_user_id()
    project = Project.query.get_or_404(project_id)
    if project.user_id != user_id:
        return error_response("Unauthorized", 403)

    db.session.delete(project)
    db.session.commit()
    return jsonify({"message": "Project deleted successfully."})
