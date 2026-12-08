<style>
h1 {
    text-align: center;
    color: #ffff;
    /* background-color: #ff00d4; */
    padding: 10px;
    background-image: linear-gradient(to right, #ff00d4, #f79fcaaf);
    /* border-top: 6px solid;
    border-bottom: 6px solid; */
    }

ul{
    li{
        color: #ff00d4;
    }
}


h2{
    border: 5px double #ff00d4;
    text-align: center;
    padding: 5px;
}

h3{
    font-size: 15px;
    background: #ff00d4;
}

tr{
    th{
    border-bottom: 2px solid;
    color: #ffffff;
    padding: 10px;
    }
    td{
    padding: 10px;
    color: #ff00d4;
    }
}
</style>

#  Table of contents
- [Motivations](#motivation)
- [Features](#features)
    - [Music App](#music-app)
    - [Message App](#message-app)
    - [Camera App](#camera-app)
    - [Back Button](#back-button)
- [Evolution, inspirations & changes](#evolution-experiments--changes)
- [Resources](#resources)
- [Expected outcomes for the project](#expected-outcomes-for-the-project)
- [Screen Grabs](#screen-grabs)

## Motivations
My motivations for project 2 to be the second iteration of mini-project one. I wanted it to be more fun. I used a lot of the same **Js** and **CSS** code, and even **HTML** names for this project, as I didn't want to start it all from scratch. 
## Features
The features of this project consists of a sign-up page that require users to put in their name, their birthdate -- which has to be higher than 18 to continue -- and a password. 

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

    // CALCULATE BIRTHDAY
    const age = calculateAge(user.b_date);
        if (age < 18) {
            alert("Sorry! You must be at least 18 years old to sign up");
            return;
        }
After clicking on the submit button, which is represented by an arrow, users get introduced to their desktop, as the name they've put for their username is the one that shows up on the next screen; thanks to this code:  

    name = user.u_name
    desktop.querySelector("#desktopTitle").textContent = `${name}'s desktop`;
In their desktop, there is three icons:
* [The music app](#music-app)
* [The message app](#message-app), and
* [The camera app](#camera-app)

### Music App
The music app allows them to import a picture file and an audio file to the website through a button:

    const coverFile = coverInput.files[0]; //So the person can only add img (png, jpeg, jpg) files
    const audioFile = audioInput.files[0]; //So the person can only add audio (mp3,mp4, wav) files

    const coverURL = URL.createObjectURL(coverFile);
    const audioURL = URL.createObjectURL(audioFile);

    //The png, jpeg, jpg file will convert into an image stored into the vinyl collection
    const cover = document.createElement("img");
    cover.src = coverURL;
    cover.alt = "Album cover";

    //The mp3, mp4, wav file will convert into audio that can be played
    const audio = document.createElement("audio");
    audio.src = audioURL;
    audio.controls = true;

    const addSongButton = document.querySelector("#addSong");
that will then get store into the Vinyl Collection in a circle object, which is meant to resemble a vinyl. 
By clicking on the vinyl, they can play and pause the music.

    record.addEventListener("click", () => {
            if (audio.paused) {
                audio.play();
            } else {
                audio.pause();
            }
        });
### Message App
For the message app, I used the codes from the websockets class we had where we built a text-box where we could talk with other people who were on the website at the same time. This is also through these cods that I was able to implement MongoDB onto my project. The message appears this way: 

    li_item.innerHTML = `${name}: ${myMessage}`;
The message app was supposed to allow live communication through this: 

    clientSocket.on("dataFromServer", function (incomingData) {
        console.log(incomingData.data);
        let li_item = document.createElement("li");
        li_item.style = "list";
        li_item.innerHTML = `user: ${incomingData.user} ------ message: ${incomingData.data}`;
        document.querySelector("#chatList").appendChild(li_item);
    });
However, when trying I tried to run two different  http://127.0.0.1:5000 pages to make it happen, it did not work. I had difficulty implementing my own HTML code/elements' names into the code I sourced from our websockets demo. 

### Camera App
The camera app allows users to take a live picture, 

    let cameraStream = null;
as long as they allow access to their camera. If they do not allow access, the window will catch an error and send a message: 

    catch (error) {
            alert("Please allow camera access so you can take AWESOME pictures!");
        }
After allowing it, reloading the page is required. The only issue is that  the reloading will send the app back to the first page, which will make them lose all of the audio/images files and messages that they've input. 
After taking a picture, the picture will be stored into a picture collection as a jpeg image:

            canvas.toBlob((blob) => {
            if (!blob) return;
            const imageURL = URL.createObjectURL(blob);
            const photo = document.createElement("img");
            photo.src = imageURL;
            photo.classList.add("camera-image");
            collection.appendChild(photo);
        }, "image/jpeg");
    });
### Back Button
Each screen has the same back button to allow users to go back to the desktop screen ("#userProfile"), allowing them to navigate through each screen. 

    document.querySelectorAll(".backButton").forEach(button => {
        button.addEventListener("click", () => {
            showScreen("userProfile");
        });
    });
## Evolution, Experiments & Changes
I experimented a lot when it came to upgrading the mini-project I. 

In fact, my first itiration was a "social media app" taking a lot of inspirations from MySpace. It was very simple, probably too simple. Users had to put in their informations separated in three section such as "Who are you?", where they'd share their names, pronouns, birthday -- that would then get calculated to know how old the user was (same birthday/age calculator code previously shown); "What are your favorites?"; where they'd share their general interests, their favorite music, movies, shows, game, books and color -- through a input[type="color"] which is a color picker that would appear as a HEX code; and "Details" where they'd write in what they're on the website for, their relationship status, their sexuality, ethnicity, zodiac sign and occupation. Then all of the data would get stored in a json file, while all of what the website would show is the information that had been inputed. 

For my second iteration, I wanted to make a library on the right side of the computer where they'd still be able to input music, but the vinyl would show up on shelves as opposed to on computer itself. However, compared to my previous project, I wanted to put less of my focus on the front-end and more of it on the back-end. 

In the end, I decided to make a computer where a person could access their desktop by signing up into it an import their files, take picture (inspired by the photobooth app on the MAC) and put in messages, which was mostly already built as the concept was not that different from the library concept. 

## Resources
The resources I used were W3School for the HTML, CSS and also JavaScript,  I also used a lot of code previously used for my mini-project one. Moreover, during the studio-time class, Sabine helped me with my env. document that I had accidentally commited, helped me set up my mongoDB , and also helped me implement the websockets code into my own,  for the message app, allowing users' input to be saved in it. 
I also used pinterest for layout inspiration and for the image assets. 
Finally, when it came to the Js code as a tool to help, especially for the music screen as it was something that I had never done before: 

    const coverFile = coverInput.files[0];
    const audioFile = audioInput.files[0];

    const coverURL = URL.createObjectURL(coverFile);
    const audioURL = URL.createObjectURL(audioFile);

## Expected outcomes for the project
I expected the project to be able to store the imports permanently, no matter how many times somebody reloaded the page, but that is something that i did not understand how to do. I also wanted the text-messages to allow live communication with other people that might be on the side at the same time, but that did not happen.

Other than that, I am quite satisfied with how it turned out.

# SCREEN GRABS
Main Page           |  Desktop
:-------------------------:|:-------------------------:
What appears when the page is loaded ![Main Page](static/images/screenGrabs/mainPage.png)  | Music, message and camera app in respective order ![Dekstop](static/images/screenGrabs/desktop.png) 

Music Screen        |  Message Screen 
:-------------------------:|:-------------------------:
Where they import the files and how the music is stored![Music](static/images/screenGrabs/music.png) | How messages show up![Message](static/images/screenGrabs/messages.png) 

Music Screen        |  Message Screen 
:-------------------------:|:-------------------------:
Live Camera ![Camera](static/images/screenGrabs/camera.png) | How pictures are stored ![Camera Storing](static/images/screenGrabs/camera_pictures.png)