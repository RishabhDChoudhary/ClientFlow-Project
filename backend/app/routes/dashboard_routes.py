from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required
from app.models.client import Client
from app.models.project import Project
from app.models.task import Task
from app.utils.helpers import current_user_id

dashboard_bp = Blueprint("dashboard_bp", __name__)

@dashboard_bp.get("")
@jwt_required()
def get_dashboard():
    user_id = current_user_id()
    return jsonify({
        "clientsCount": Client.query.filter_by(user_id=user_id).count(),
        "projectsCount": Project.query.filter_by(user_id=user_id).count(),
        "todoTasksCount": Task.query.filter_by(user_id=user_id, status="todo").count(),
        "completedTasksCount": Task.query.filter_by(user_id=user_id, status="done").count(),
    })
