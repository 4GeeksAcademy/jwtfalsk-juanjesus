"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User, Favorite  # ✅ Import Favorite
from api.utils import generate_sitemap, APIException
from flask_cors import CORS

from flask_jwt_extended import create_access_token
from flask_jwt_extended import get_jwt_identity
from flask_jwt_extended import jwt_required

api = Blueprint('api', __name__)

# Allow CORS requests to this API from any origin (o especifica tu frontend en desarrollo)
CORS(api, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True)


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():
    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }
    return jsonify(response_body), 200


@api.route('/signup', methods=["POST"])
def signup():
    data = request.get_json()
    if not data.get("email") or not data.get("password"):
        return jsonify({"msg": "Email and password are required"}), 400

    existing_user = db.session.execute(db.select(User).where(User.email == data["email"])).scalar_one_or_none()
    if existing_user:
        return jsonify({"msg": "User with this email already existing"}), 400

    new_user = User(email=data["email"])
    new_user.set_password(data["password"])
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"msg": "User created successfully"}), 201


@api.route('/login', methods=["POST"])
def login():
    data = request.get_json()
    if not data.get("email") or not data.get("password"):
        return jsonify({"msg": "Email and password are required"}), 400

    user = db.session.execute(db.select(User).where(User.email == data["email"])).scalar_one_or_none()
    if user is None or not user.check_password(data["password"]):
        return jsonify({"msg": "Invalid email or password"}), 401

    access_token = create_access_token(identity=str(user.id))
    return jsonify({"msg": "Login successful", "token": access_token}), 200


@api.route('/profile', methods=["GET"])
@jwt_required()
def get_profile():
    user_id = get_jwt_identity()
    user = db.session.get(User, int(user_id))
    if not user:
        return jsonify({"msg": "User not found"}), 404
    return jsonify(user.serialize()), 200


@api.route("/favorites", methods=["GET"])
@jwt_required()
def get_favorites():
    user_id = get_jwt_identity()
    user = db.session.get(User, int(user_id))
    if not user:
        return jsonify({"msg": "User not found"}), 404

    favorites = [fav.serialize() for fav in user.favorites]
    return jsonify(favorites), 200


@api.route("/favorites", methods=["POST"])
@jwt_required()
def add_favorite():
    user_id = get_jwt_identity()
    data = request.get_json()

    if not data or "type" not in data or "uid" not in data or "name" not in data:
        return jsonify({"msg": "Invalid favorite data"}), 400

    existing = db.session.execute(
        db.select(Favorite).where(
            Favorite.user_id == user_id,
            Favorite.uid == data["uid"],
            Favorite.type == data["type"]
        )
    ).scalar_one_or_none()

    if existing:
        return jsonify({"msg": "Favorite already exists"}), 400

    new_fav = Favorite(
        user_id=user_id,
        type=data["type"],
        uid=data["uid"],
        name=data["name"]
    )
    db.session.add(new_fav)
    db.session.commit()

    return jsonify(new_fav.serialize()), 201


@api.route("/favorites/<type>/<uid>", methods=["DELETE"])
@jwt_required()
def delete_favorite(type, uid):
    user_id = get_jwt_identity()
    favorite = db.session.execute(
        db.select(Favorite).where(
            Favorite.user_id == user_id,
            Favorite.uid == uid,
            Favorite.type == type
        )
    ).scalar_one_or_none()

    if not favorite:
        return jsonify({"msg": "Favorite not found"}), 404

    db.session.delete(favorite)
    db.session.commit()
    return jsonify({"msg": "Favorite deleted"}), 200
