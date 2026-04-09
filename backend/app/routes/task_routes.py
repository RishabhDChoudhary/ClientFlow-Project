from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required
from app import db
from app.models.project import Project
from app.models.task import Task
from app.utils.helpers import current_user_id, error_response, parse_date

task_bp = Blueprint("task_bp", __name__)
VALID_STATUSES = {"todo", "in-progress", "done"}

@task_bp.get("")
@jwt_required()
def get_tasks():
    user_id = current_user_id()
    tasks = Task.query.filter_by(user_id=user_id).order_by(Task.created_at.desc()).all()
    return jsonify([task.to_dict() for task in tasks])

@task_bp.post("")
@jwt_required()
def create_task():
    user_id = current_user_id()
    data = request.get_json() or {}
    title = (data.get("title") or "").strip()
    description = (data.get("description") or "").strip()
    status = (data.get("status") or "todo").strip()
    due_date = data.get("dueDate") or ""
    project_id = data.get("projectId")

    if not title or not description or not project_id:
        return error_response("Title, description, and project are required.")
    if status not in VALID_STATUSES:
        return error_response("Invalid task status.")

    project = Project.query.get(project_id)
    if project is None or project.user_id != user_id:
        return error_response("Invalid project.", 403)

    task = Task(
        title=title,
        description=description,
        status=status,
        due_date=parse_date(due_date) if due_date else None,
        project_id=project_id,
        user_id=user_id,
    )
    db.session.add(task)
    db.session.commit()
    return jsonify({"message": "Task created successfully.", "task": task.to_dict()}), 201

@task_bp.put("/<int:task_id>")
@jwt_required()
def update_task(task_id):
    user_id = current_user_id()
    task = Task.query.get_or_404(task_id)
    if task.user_id != user_id:
        return error_response("Unauthorized", 403)

    data = request.get_json() or {}
    title = (data.get("title") or "").strip()
    description = (data.get("description") or "").strip()
    status = (data.get("status") or "todo").strip()
    due_date = data.get("dueDate") or ""
    project_id = data.get("projectId")

    if not title or not description or not project_id:
        return error_response("Title, description, and project are required.")
    if status not in VALID_STATUSES:
        return error_response("Invalid task status.")

    project = Project.query.get(project_id)
    if project is None or project.user_id != user_id:
        return error_response("Invalid project.", 403)

    task.title = title
    task.description = description
    task.status = status
    task.due_date = parse_date(due_date) if due_date else None
    task.project_id = project_id
    db.session.commit()
    return jsonify({"message": "Task updated successfully.", "task": task.to_dict()})

@task_bp.delete("/<int:task_id>")
@jwt_required()
def delete_task(task_id):
    user_id = current_user_id()
    task = Task.query.get_or_404(task_id)
    if task.user_id != user_id:
        return error_response("Unauthorized", 403)

    db.session.delete(task)
    db.session.commit()
    return jsonify({"message": "Task deleted successfully."})
