from mongoengine import Document,StringField,DateField,EmailField,IntField,DateTimeField
import datetime

class Booking(Document):
    customer_name = StringField(required=True)
    email = EmailField(required=True)
    ph_no = IntField(required=True)
    room_type = StringField(required=True)
    check_in = DateField(required=True)
    check_out = DateField(required=True)
    guests = IntField(default=1)
    address=StringField(required=True)
    created_at=StringField(default=str(datetime.datetime.now()))
    meta={
        "collection":"booking",
        "db_alias":"default"
    }