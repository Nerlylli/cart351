from dotenv import load_dotenv
from flask import Flask, render_template, request
from flask_socketio import SocketIO, send, emit, join_room, leave_room
from flask_pymongo import PyMongo
import os
import json

load_dotenv()  # Load variables from .env and .flaskenv
db_user = os.getenv('MONGODB_USERNAME')
db_pass = os.getenv('MONGODB_PASSWORD')
db_name = os.getenv('DATABASE_NAME')
print(db_user)

uri = os.getenv("MONGODB_URI")
uri = uri+f"/{db_name}?retryWrites=true&w=majority"
app = Flask(__name__)
# app.config['SECRET_KEY'] = 'your_secret_key'

app.config["MONGO_URI"] = uri
app.secret_key = 'BAD_SECRET_KEY'
mongo = PyMongo(app)

users = {}
socketio = SocketIO(app)

try:
    #get details of the client
    print (mongo.cx)
    #get db
    print (mongo.db)
    #get collection
    print (mongo.db.projectII)
    print("You successfully connected to MongoDB!")
except Exception as e:
    print(e)

# main page route
@app.route('/')
def index():
    return render_template("index.html")

# so it goes in json
@app.route('/getData', methods=['POST'])
def getData():
    data = {'user_name': request.form["u_name"],
         'birthdate': request.form["b_date"],
         'password': request.form["password"]
        }
    
    try: 
        result = mongo.db.projectII.insert_one(data)
        return({"added":"success"})
    except Exception as e:
        print(e)

# app.run(debug=True)
socketio.run(app, debug=True)