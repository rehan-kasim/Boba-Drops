var game = document.getElementById("game");
var bucket = document.getElementById("bucket");
var boba = document.getElementById("boba");
var grenade = document.getElementById("grenade");
var overlay = document.getElementById("overlay");
var message = document.getElementById("message");
var startBtn = document.getElementById("startBtn");

var score;
var lives;
var bucketX;
var bobaX, bobaY;
var grenadeX, grenadeY;
var timer;

var highScore = localStorage.getItem("highScore");

if (highScore == null) {
  highScore = 0;
} else {
  highScore = Number(highScore);
}

document.getElementById("highscore").innerHTML = highScore;
startBtn.onclick = startGame;

function startGame() {
  score = 0;
  lives = 3;
  bucketX = 0;
  bucket.style.left = bucketX + "px";
  document.getElementById("score").innerHTML = score;
  document.getElementById("lives").innerHTML = lives;

  overlay.style.display = "none";
  boba.style.display = "block";
  grenade.style.display = "block";

  newBoba();
  newGrenade();

  clearInterval(timer);
  timer = setInterval(updateGame, 20);
}

function newBoba() {
  bobaX = Math.floor(Math.random() * (game.clientWidth - 28));
  bobaY = -30;
}

function newGrenade() {
  grenadeX = Math.floor(Math.random() * (game.clientWidth - 28));
  grenadeY = -250;
}

function updateGame() {
  var speed = 3 + score * 0.2;
  bobaY = bobaY + speed;
  grenadeY = grenadeY + speed;

  boba.style.left = bobaX + "px";
  boba.style.top = bobaY + "px";
  grenade.style.left = grenadeX + "px";
  grenade.style.top = grenadeY + "px";

  // Boba caught
  if (isCaught(bobaX, bobaY)) {
    score = score + 1;
    newBoba();
    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore);
      document.getElementById("highscore").innerHTML = highScore;
    }
  }

  // Boba missed
  if (bobaY > game.clientHeight) {
    lives = lives - 1;
    newBoba();
  }

  // Grenade caught
  if (isCaught(grenadeX, grenadeY)) {
    lives = lives - 1;
    newGrenade();
  }

  // Grenade avoided
  if (grenadeY > game.clientHeight) {
    newGrenade();
  }

  document.getElementById("score").innerHTML = score;
  document.getElementById("lives").innerHTML = lives;

  if (lives <= 0) {
    endGame();
  }
}

function isCaught(x, y) {
  var top = bucket.offsetTop;

  if (y + 28 >= top && y <= top + 20 && x + 28 >= bucketX && x <= bucketX + 80) {
    return true;
  } else {
    return false;
  }
}

function moveBucket(x) {
  if (x < 0) {
    x = 0;
  }
  if (x > game.clientWidth - 80) {
    x = game.clientWidth - 80;
  }
  bucketX = x;
  bucket.style.left = bucketX + "px";
}

document.onkeydown = function(event) {
  if (event.key == "ArrowLeft") {
    moveBucket(bucketX - 25);
  }
  if (event.key == "ArrowRight") {
    moveBucket(bucketX + 25);
  }
};

game.onpointermove = function(event) {
  var gameLeft = game.getBoundingClientRect().left;
  moveBucket(event.clientX - gameLeft - 40);
};

function endGame() {
  clearInterval(timer);
  message.innerHTML = "Game Over! Score: " + score;
  startBtn.innerHTML = "Play Again";
  overlay.style.display = "flex";
}