import os
from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required
from groq import Groq

chat_bp = Blueprint("chat_bp", __name__)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

@chat_bp.post("")
@jwt_required()
def chat():
    data = request.get_json() or {}
    message = (data.get("message") or "").strip()

    if not message:
        return jsonify({"message": "Message is required."}), 400

    try:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are ClientFlow AI, a helpful business assistant for freelancers, "
                        "agencies, and consultants. Help users with clients, projects, tasks, "
                        "productivity, proposals, and workflow advice. Keep responses practical."
                    ),
                },
                {
                    "role": "user",
                    "content": message,
                },
            ],
            temperature=0.7,
            max_completion_tokens=500,
        )

        reply = completion.choices[0].message.content
        return jsonify({"reply": reply})

    except Exception as error:
        return jsonify({"message": str(error)}), 500