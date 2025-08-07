from flask import Flask,request,jsonify
from flask_cors import CORS
from routes.authRoutes import auth_bp
from routes.bookingRoutes import booking_bp
from routes.roomsRoutes import room_bp
from config.database import connect_db

app=Flask(__name__)
CORS(app, supports_credentials=True,origins=["http://localhost:5173"])
connect_db()


app.register_blueprint(auth_bp,url_prefix='/api/auth')
app.register_blueprint(booking_bp,url_prefix='/api/booking')
app.register_blueprint(room_bp,url_prefix='/api/rooms')



if __name__=='__main__':
    app.run(host="localhost",port=4000, debug=True)