const player = document.getElementById("player");
const treasure = document.getElementById("treasure");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const playAgainBtn = document.getElementById("restart");

let playerX = 60;
let playerY = 90;
let treasureX = 200;
let treasureY = 200;
let distance = 20; // how far a player moves per key press
let score = 0;
let timeLeft = 30;
let gameInterval;
let gameOver = false;

function setPositions() {
  player.style.left = playerX + "px";
  player.style.top = playerY + "px";
  treasure.style.left = treasureX + "px";
  treasure.style.top = treasureY + "px";
}

// moving when using a key
document.addEventListener("keydown", (e) => {
  if (gameOver) return; // stop moving if game ended

  const maxX = window.innerWidth - player.offsetWidth;
  const maxY = window.innerHeight - player.offsetHeight;
  switch (e.key) {
    case "ArrowUp":
      playerY = Math.max(0, playerY - distance);
      break;
    case "ArrowDown":
      playerY = Math.min(maxY, playerY + distance);
      break;
    case "ArrowLeft":
      playerX = Math.max(0, playerX - distance);
      break;
    case "ArrowRight":
      playerX = Math.min(maxX, playerX + distance);
      break;
  }

  setPositions();
  checkTreasure();
});

// moving when clicking
document.addEventListener("click", (e) => {
  if (gameOver) return; // stop moving if game ended

  const maxX = window.innerWidth - player.offsetWidth;
  const maxY = window.innerHeight - player.offsetHeight;

  playerX = Math.min(maxX, e.clientX - player.offsetWidth / 2);
  playerY = Math.min(maxY, e.clientY - player.offsetHeight / 2);

  setPositions();
  checkTreasure();
});

// check if a player touches the treasure
function checkTreasure() {
  if (gameOver) return; // stop scoring if game ended

  const playerRect = player.getBoundingClientRect();
  const treasureRect = treasure.getBoundingClientRect();

  if (
    playerRect.left < treasureRect.right &&
    playerRect.right > treasureRect.left &&
    playerRect.top < treasureRect.bottom &&
    playerRect.bottom > treasureRect.top
  ) {
    score++;
    scoreDisplay.textContent = "Score: " + score;
    moveTreasure();
  }
}

// puts treasure in a new random place
function moveTreasure() {
  const maxX = window.innerWidth - treasure.offsetWidth;
  const maxY = window.innerHeight - treasure.offsetHeight;

  treasureX = Math.floor(Math.random() * maxX);
  treasureY = Math.floor(Math.random() * maxY);

  setPositions();
}

// countdown
function startGame() {
  gameOver = false; // start a new game
  gameInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = "Time: " + timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  gameOver = true; // stop the game
  clearInterval(gameInterval);
  playAgainBtn.style.display = "block";
}

function resetGame() {
  playerX = 60;
  playerY = 90;
  score = 0;
  timeLeft = 30;
  scoreDisplay.textContent = "Score: " + score;
  timerDisplay.textContent = "Time: " + timeLeft;
  setPositions();
  playAgainBtn.style.display = "none";
  startGame();
}

playAgainBtn.addEventListener("click", resetGame);

setPositions();
startGame();
