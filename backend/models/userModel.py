from mongoengine import Document,StringField,EmailField
import datetime

class User(Document):
    name=StringField(required=True,max_length=30)
    email=EmailField(required=True,unique=True)
    password=StringField(required=True)
    created_at=StringField(default=str(datetime.datetime.now()))
    meta={
        "collection":"users",
        "db_alias":"default"
    }