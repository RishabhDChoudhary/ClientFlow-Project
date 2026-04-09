from datetime import datetime
from flask import jsonify
from flask_jwt_extended import get_jwt_identity

def current_user_id():
    return int(get_jwt_identity())

def parse_date(value):
    if not value:
        return None
    return datetime.strptime(value, "%Y-%m-%d").date()

def error_response(message, status_code=400):
    return jsonify({"message": message}), status_code
