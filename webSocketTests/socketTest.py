from flask import Flask, render_template, request
from flask_socketio import SocketIO, send, emit, join_room, leave_room

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your_secret_key'
users = {}

socketio = SocketIO(app)

@app.route('/')
def index():
    return render_template('socketTest.html')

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