//Elements used
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noButton = document.querySelector(".no-btn");
const yesButton = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");
const heartsLayer = document.getElementById("hearts-layer");
//audio for yes -best i ever had
const song = new Audio("assets/best-i-ever-had.mp3")
const noSound1 = new Audio("assets/no_1.mp3");
const noSound2 = new Audio("assets/no_2.mp3");
const noSound3 = new Audio("assets/no_3.mp3");

//Envelope Click Event
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout( () => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);
});


 // LOGIC TO MAKE YES button GROW when no clicked

 let yesScale = 1;
 let count = 0;
yesButton.style.position = "relative";
yesButton.style.transformOrigin = "center center";
yesButton.style.transition = "transform 0.3s ease";


noButton.addEventListener("click", () => {
    yesScale += 2;


    if (yesButton.style.position !== "fixed") {
        yesButton.style.position = "fixed";
        yesButton.style.top = "50%";
        yesButton.style.left = "50%";
        yesButton.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
    } else {
        yesButton.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
    }

    if (count === 0) {
        noSound1.currentTime = 0;
        noSound1.play();
        count++;
    } else if (count === 1) {
        noSound2.currentTime = 0;
        noSound2.play();
        count++;
    } else {
        noSound3.currentTime = 0;
        noSound3.play();
    }
});

//YES IS clicked
yesButton.addEventListener("click", () => {
    setTimeout( () => {
        song.currentTime = 0;
        song.play();
    },500);

    title.textContent = "LETS GOOOOOO";
    catImg.src = "assets/cat_dance.gif";
    document.querySelector(".letter-window").classList.add("final");
    buttons.style.display = "none";
    finalText.style.display = "block";
    heartBurst(4, 100);
});


function spawnHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "💗❤️"; // change to ❤️ 💕 💘 etc.

  // random horizontal position
  heart.style.left = Math.random() * 100 + "vw";

  // random duration (how fast it floats)
  const duration = 2 + Math.random() * 2; // 2–4s
  heart.style.animationDuration = duration + "s";

  // random size
  const size = 16 + Math.random() * 24; // 16–40px
  heart.style.fontSize = size + "px";

  heartsLayer.appendChild(heart);

  // remove after animation finishes
  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

function heartBurst(seconds = 3, rateMs = 120) {
  const interval = setInterval(spawnHeart, rateMs);
  setTimeout(() => clearInterval(interval), seconds * 1000);
}
