from mongoengine import Document,StringField,EmailField
import datetime

class Rooms(Document):
    room_no=StringField(required=True,max_length=30)
    type=StringField(required=True,unique=True)
    status=StringField(required=True)
    price=StringField(required=True)
    created_at=StringField(default=str(datetime.datetime.now()))
    meta={
        "collection":"rooms",
        "db_alias":"default"
    }