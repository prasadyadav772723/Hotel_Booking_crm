from flask import Blueprint,request,jsonify,make_response
from models.bookingModel import Booking
from models.customerModel import Customer
import bcrypt
import jwt
import datetime
import os

booking_bp=Blueprint('booking',__name__)

@booking_bp.route("/add-booking", methods=["POST"])
def add_booking():
    data = request.get_json()
    if data:
        booking = Booking(
            customer_name=data["customerName"],
            email=data["email"],
            ph_no=data["ph_no"],
            address=data["address"],
            room_type=data["roomType"],
            check_in=data["checkIn"],
            check_out=data["checkOut"],
            guests=data["guests"]
        )
        booking.save()
        return jsonify({"message": "Booking added successfully"}), 201
    else:
        return jsonify({"message": "Error while booking"}), 404


@booking_bp.route('/all-bookings',methods=["GET"])
def all_users():
    try:
        result=Booking.objects()
        if result:
            bookings=[]
            for booking in result:
                bookings.append({
                    "id":str(booking.id),
                    "customer_name":booking.customer_name,
                    "room_type":booking.room_type,
                    "check_in":booking.check_in,
                    "check_out":booking.check_out
                })
            return jsonify({"message":"All bookings fetched cusscessfully ","data":bookings}),200
        else:
            return jsonify({"message":"NO bookings found !"}),401
    except:
        return jsonify({"message":"Internal server Error ! "}),500
    
@booking_bp.route('/get-booking/<id>',methods=["GET"])
def get_booking(id):
    booking=Booking.objects(id=id).first()
    booking={
        "id":str(booking.id),
        "customer_name":booking.customer_name,
        "room_type":booking.room_type,
        "check_in":booking.check_in,
        "check_out":booking.check_out
    }
    return jsonify({"data":booking,"message":"users fetched cusscessfully "}),200
            
@booking_bp.route('/update-booking/<id>',methods=["PUT"])
def update_booking(id):
    updated_data=request.get_json()
    booking=Booking.objects(id=id)
    booking.update(**updated_data)
    return jsonify({"message":"booking Updated successfylly"})

@booking_bp.route('/delete-booking/<id>',methods=["DELETE"])
def delete_booking(id):
    try:
        booking=Booking.objects(id=id).first()
        if booking:
            result=booking.delete()
            if result==None:
                return jsonify({"message":"booking Deleted Successfully"}),200
            else:
                return jsonify({"message":"error while deleting booking"}),500
        else:
            return jsonify({"message":"booking not found in database"}),204
    except:
        return  jsonify({"message":"internal server error"}),500
    

#Customer apis

@booking_bp.route('/all-customers',methods=["GET"])
def all_customers():
    try:
        result=Booking.objects()
        if result:
            Bookings=[]
            for booking in result:
                Bookings.append({
                    "id":str(booking.id),
                    "customer_name":booking.customer_name,
                    "email":booking.email,
                    "ph_no":booking.ph_no,
                    "address":booking.address 
                })
            return jsonify({"message":"All customers fetched cusscessfully ","data":Bookings}),200
        else:
            return jsonify({"message":"NO customers found !"}),401
    except:
        return jsonify({"message":"Internal server Error ! "}),500
    
@booking_bp.route('/get-customer/<id>',methods=["GET"])
def get_customer(id):
    booking=Booking.objects(id=id).first()
    booking={
        "id":str(booking.id),
        "customer_name":booking.customer_name,
        "email":booking.email,
        "ph_no":booking.ph_no,
        "address":booking.address
    }
    return jsonify({"data":booking,"message":"customer fetched cusscessfully "}),200
    

@booking_bp.route('/update-customer/<id>',methods=["PUT"])
def update_customer(id):
    updated_data=request.get_json()
    booking=Booking.objects(id=id)
    booking.update(**updated_data)
    return jsonify({"message":"customer Updated successfylly"})

@booking_bp.route('/delete-customer/<id>',methods=["DELETE"])
def delete_customer(id):
    try:
        booking=Booking.objects(id=id).first()
        if booking:
            result=booking.delete()
            if result==None:
                return jsonify({"message":"customer Deleted Successfully"}),200
            else:
                return jsonify({"message":"error while deleting customer"}),500
        else:
            return jsonify({"message":"customer not found in database"}),204
    except:
        return  jsonify({"message":"internal server error"}),500