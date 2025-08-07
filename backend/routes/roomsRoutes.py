from flask import Blueprint,request,jsonify,make_response
from models.roomsModel import Rooms
import bcrypt
import jwt
import datetime
import os

room_bp=Blueprint('rooms',__name__)

@room_bp.route("/add-room", methods=["POST"])
def add_room():
    data = request.get_json()
    if data:
        room = Rooms(
            room_no=data["room_no"],
            type=data["type"],
            status=data["status"],
            price=data["price"]
            
        )
        room.save()
        return jsonify({"message": "room added successfully"}), 201
    else:
        return jsonify({"message": "Error while booking"}), 404


@room_bp.route('/all-rooms',methods=["GET"])
def all_rooms():
    try:
        result=Rooms.objects()
        if result:
            rooms=[]
            for room in result:
                rooms.append({
                    "id":str(room.id),
                    "room_no":room.room_no,
                    "type":room.type,
                    "status":room.status,
                    "price":room.price
                    
                })
            return jsonify({"message":"All roomss fetched cusscessfully ","data":rooms}),200
        else:
            return jsonify({"message":"NO rooms found !"}),401
    except:
        return jsonify({"message":"Internal server Error ! "}),500
    
@room_bp.route('/get-room/<id>',methods=["GET"])
def get_room(id):
    room=Rooms.objects(id=id).first()
    room={
        "id":str(room.id),
        "room_no":room.room_no,
        "type":room.type,
        "status":room.status,
        "price":room.price
    }
    return jsonify({"data":room,"message":"users fetched cusscessfully "}),200
            
@room_bp.route('/update-room/<id>',methods=["PUT"])
def update_room(id):
    updated_data=request.get_json()
    room=Rooms.objects(id=id)
    room.update(**updated_data)
    return jsonify({"message":"room Updated successfylly"})

@room_bp.route('/delete-room/<id>',methods=["DELETE"])
def delete_room(id):
    try:
        room=Rooms.objects(id=id).first()
        if room:
            result=room.delete()
            if result==None:
                return jsonify({"message":"room Deleted Successfully"}),200
            else:
                return jsonify({"message":"error while deleting room"}),500
        else:
            return jsonify({"message":"room not found in database"}),204
    except:
        return  jsonify({"message":"internal server error"}),500
    
