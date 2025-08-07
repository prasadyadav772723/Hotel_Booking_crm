from mongoengine import Document,StringField,EmailField
import datetime

class Customer(Document):
    name=StringField(required=True,max_length=30)
    email=EmailField(required=True,unique=True)
    ph_no=StringField(required=True)
    address=StringField(required=True)
    created_at=StringField(default=str(datetime.datetime.now()))
    meta={
        "collection":"customers",
        "db_alias":"default"
    }