from flask import Blueprint,request,jsonify,make_response
from models.userModel import User
from models.bookingModel import Booking
from models.customerModel import Customer
import bcrypt
import jwt
import datetime
import os


auth_bp=Blueprint('auth',__name__)
@auth_bp.route('/signup',methods=["POST"])
def signup():
    data=request.get_json()
    if data:
        try:
            hash_password=bcrypt.hashpw(data["password"].encode(),bcrypt.gensalt()).decode()
            user=User(
                name=data["name"],
                email=data["email"],
                password=hash_password
            )
            user.save()
            return jsonify({"message":"data saved"}),200
        except:
            return "Database Error!"
    else:
        return "required all fields"

@auth_bp.route('/signin',methods=["POST"])
def signin():
    try:
        data=request.get_json()
        if data:
            email_check=User.objects(email=data["email"]).first()
            if email_check:
                password_check=bcrypt.checkpw(data["password"].encode(),email_check.password.encode())
                if password_check:
                    token=jwt.encode({"id":str(email_check.id),"exp":datetime.datetime.utcnow()+datetime.timedelta(1)},os.getenv("JWT_KEY"),algorithm="HS256")
                    response=make_response(jsonify({"message":"sign in Successfull"}),200)
                    response.set_cookie("token",token,httponly=False,secure=False,samesite="LAX")
                    response.set_cookie("id",str(email_check.id),httponly=False,secure=False,samesite="LAX")
                    return response
                else:
                    response=make_response(jsonify({"message":"invalid password"}))
                    return  response
            else:
                response=make_response(jsonify({"message":"email not found"}))
                return  response
        else: 
            response=make_response(jsonify({"message":"email and password required!"}))
            return  response
    except:
        response=make_response(jsonify({"message":"Internal server error!"}))
        
        return response

@auth_bp.route('/sign-out', methods=["POST"])
def sign_out():
    response = make_response(jsonify({"message": "Sign out successful"}), 200)
    response.delete_cookie("token", samesite="Lax", secure=False)  # match these with how you set them
    response.delete_cookie("id", samesite="Lax", secure=False)
    return response





    

