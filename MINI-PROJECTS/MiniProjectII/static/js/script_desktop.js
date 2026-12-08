// SUBMIT FORM
document.addEventListener("DOMContentLoaded", () => {

    let name = "";

    // BIRTHDAY DATE - INTO AGE
    function calculateAge(birthday) {
        const today = new Date();
        const birthDate = new Date(birthday + "T00:00:00");
        let age = today.getFullYear() - birthDate.getFullYear();
        const month = today.getMonth() - birthDate.getMonth();
        if (
            month < 0 ||
            (month === 0 && today.getDate() < birthDate.getDate())
        ) {
            age--;
        }
        return age;
    }

    //FORM TURNS INTO USER DESKTOP
    function displayProfile(user) {
        const form = document.querySelector("#getUserInfo");
        const desktop = document.querySelector("#userProfile");

        // NAME
        name = user.u_name
        desktop.querySelector("#desktopTitle").textContent = `${name}'s desktop`;

        // SHOW DESKTOP
        form.replaceWith(desktop);
        desktop.style.display = "block"
    }

    function showScreen(screenId) {
        const screens = document.querySelectorAll("#userProfile, .app-screen");
        screens.forEach(screen => {
            screen.style.display = "none";
        });

        const selectedScreen = document.getElementById(screenId);
        if (selectedScreen) {
            selectedScreen.style.display = "block";
        }

        document.querySelector(`#${screenId}`).style.display = "block";
    }




    // let uName = "";
    let io_client = io(); //js library
    let clientSocket = io_client.connect('http://localhost:5000');
    console.log(clientSocket)

    // SCREENS
    // Messages
    document.querySelector("#message").addEventListener("click", () => {
        showScreen("messageScreen");
    });
    // display = "block", so it only shows up when we are inside the message screen
    document.querySelector("#chat").style.display = "block";

    // query selector is whenever you want to make something interactive - can be an id, class, tag, etc. 
    // document.querySelector("#uButton").addEventListener("click", function () {
    //     // uName = document.querySelector("#uName").value;
    //     // console.log(uName);
    //     //inital handshake send to server
    //     //emit: send out, on the client section
    //     clientSocket.emit("join", name);  // Notify server of new user
    // });

    // receive notice from server :)
    clientSocket.on("join-complete", function (data) {
        console.log("server registered my join");
        //hide the username input
        // document.querySelector(".username-container").style.display = "none"
        document.querySelector("#chat").style.display = "block";
    });

    document.querySelector("#sub").addEventListener("click", function (event) {
        event.preventDefault();
        let myMessage = document.querySelector("#inputMessage").value;
        console.log(myMessage);

        // back message to emit
        let dataToSend = { data: myMessage };
        // emit the message to serve
        clientSocket.emit("textData", dataToSend);
        // 
        let li_item = document.createElement("li");
        li_item.style = "list"
        li_item.innerHTML = `${name}: ${myMessage}`;
        document.querySelector("#chatList").appendChild(li_item);
        // document.querySelector("#inputMessage").value = "";
    });

    // allows live communication 
    clientSocket.on("dataFromServer", function (incomingData) {
        console.log(incomingData.data);
        let li_item = document.createElement("li");
        li_item.style = "list";
        li_item.innerHTML = `user: ${incomingData.user} ------ message: ${incomingData.data}`;
        document.querySelector("#chatList").appendChild(li_item);
    });

    // Music
    document.querySelector("#music").addEventListener("click", () => {
        showScreen("musicScreen");
    });

    const addSongButton = document.querySelector("#addSong");
    addSongButton.addEventListener("click", () => {
        const coverInput = document.querySelector("#cover");
        const audioInput = document.querySelector("#audio");
        const collection = document.querySelector("#vinylCollection");

        const coverFile = coverInput.files[0];
        const audioFile = audioInput.files[0];

        const coverURL = URL.createObjectURL(coverFile);
        const audioURL = URL.createObjectURL(audioFile);

        const vinyl = document.createElement("div");
        vinyl.classList.add("vinyl-item");

        //vinyl image
        const record = document.createElement("div");
        record.classList.add("vinyl-record");

        const cover = document.createElement("img");
        cover.src = coverURL;
        cover.alt = "Album cover";

        record.appendChild(cover);

        // audio player
        const audio = document.createElement("audio");
        audio.src = audioURL;
        audio.controls = true;

        // click vinyl to play or pause the music
        record.addEventListener("click", () => {
            if (audio.paused) {
                audio.play();
            } else {
                audio.pause();
            }
        });


        vinyl.appendChild(record);
        collection.appendChild(vinyl);

        //  can add audio and image as many times
        coverInput.value = "";
        audioInput.value = "";

    });

    // Camera
    document.querySelector("#camera").addEventListener("click", () => {
        showScreen("cameraScreen");
        openCamera();
    });

    const video = document.querySelector("#cameraPreview");
    const takePhotoButton = document.querySelector("#takePhoto");
    const canvas = document.querySelector("#photoCanvas");
    const collection = document.querySelector("#photoCollection");

    let cameraStream = null;

    async function openCamera() {
        try {

            cameraStream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: false
            });

            video.srcObject = cameraStream;

        } catch (error) {
            alert("Please allow camera access so you can take AWESOME pictures!");
        }
    }

    // TAKE PICTURE
    takePhotoButton.addEventListener("click", () => {
        const context = canvas.getContext("2d");

        // so the picture can be uploaded properly
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0);

        // convert camera picture into image
        canvas.toBlob((blob) => {
            if (!blob) return;
            const imageURL = URL.createObjectURL(blob);
            const photo = document.createElement("img");
            photo.src = imageURL;
            photo.classList.add("camera-image");
            collection.appendChild(photo);

        }, "image/jpeg");
    });

    // when i leave the camera screen, the camera will stop functioning
    document.querySelectorAll(".backButton").forEach(button => {
        button.addEventListener("click", () => {
            if (cameraStream) {
                cameraStream.getTracks().forEach(track => track.stop());
                cameraStream = null;
                video.srcObject = null;
            }
        });

    });

    // BACKBUTTON
    document.querySelectorAll(".backButton").forEach(button => {
        button.addEventListener("click", () => {
            showScreen("userProfile");
        });
    });

    const form = document.querySelector("#getUserInfo");
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        const user = Object.fromEntries(formData.entries());

        // AGE
        const age = calculateAge(user.b_date);
        if (age < 18) {
            alert("Sorry! You must be at least 18 years old to sign up");
            return;
        }

        displayProfile(user);
    });
});