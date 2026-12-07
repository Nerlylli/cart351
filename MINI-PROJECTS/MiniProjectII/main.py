from flask import Flask, render_template, request
from flask_socketio import SocketIO, send, emit, join_room, leave_room
import os
import json

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your_secret_key'
users = {}
socketio = SocketIO(app)

# main page route
@app.route('/')
def index():
    return render_template("index.html")

@app.route('/getData', methods=['POST'])
def getData():
    filePath="datajson/users.json"
    # open the file
    jsonFile = open(filePath, "r+")
    # want to check if file has data
    first_char = jsonFile.read(1)
    # if is empty (first time)
    if not first_char:
        print("The file is empty.")
        # put the data from the html form into the list
        theList = [request.form]
        # put into json
        json.dump(theList,jsonFile, indent=4)
        jsonFile.close()
    else:
        jsonFile.seek(0)
        print("The file has content.")
        theList = json.load(jsonFile)
        jsonFile.truncate(0)
        jsonFile.close()
        # open a new file - will overwrite
        jsonFile_write = open(filePath, "w")
        theList.append(request.form)
        json.dump(theList,jsonFile_write,indent=4)
        jsonFile_write.close()
    # send back response
    return({"added":"success"})

# handle new connection
@socketio.on('connect')
def connectFunction ():
     app.logger.info(request.sid)

# Handle new user joining     
@socketio.on('join')
def handle_join(username):
    users[request.sid] = username  # Store username by session ID
    app.logger.info("in join function")
    app.logger.info(users[request.sid])
    app.logger.info(request.sid)
    # send back message to who sent it - only be received by the messenger
    emit("join-complete", f"{username} joined the chat")

@socketio.on('textData')
def handle_text(data):
     app.logger.info(request.sid)
     app.logger.info(data)
     #send to everyone but me
     dataToSend ={}
     dataToSend["user"] = users[request.sid]
     dataToSend["data"] = data["data"]
     emit("dataFromServer",dataToSend,broadcast =True,skip_sid=request.sid)

socketio.run(app, debug=True)

# app.run(debug=True)

