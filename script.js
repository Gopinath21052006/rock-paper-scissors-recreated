
const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");
const resetBtn = document.getElementById("reset");
const themeToggle = document.getElementById("theme-toggle");

const playerDisplay = document.getElementById("player_Choice");
const computerDisplay = document.getElementById("Computer_Choice");
const playerScoreDisplay = document.getElementById("Player_Score");
const computerScoreDisplay = document.getElementById("Computer_Score");
const showText = document.getElementById("show_text");

let playerScore = 0;
let computerScore = 0;

rockBtn.addEventListener("click", () => startGame("rock"));
paperBtn.addEventListener("click", () => startGame("paper"));
scissorsBtn.addEventListener("click", () => startGame("scissors"));
resetBtn.addEventListener("click", resetGame);

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌞 Light Mode";
    localStorage.setItem("theme", "light");
  }
});


if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "🌙 Dark Mode";
}

function startGame(playerChoice) {
  const choices = ["rock", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  playerDisplay.innerText = playerChoice;
  computerDisplay.innerText = computerChoice;

  if (playerChoice === computerChoice) {
    showText.innerText = "😐 It's a Draw!";
    showText.style.color = "#999";
  } 
  else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    playerScore++;
    showText.innerText = `🎉 You Win! ${capitalize(playerChoice)} beats ${computerChoice}.`;
    showText.style.color = "#28a745"; 
  } 
  else {
    computerScore++;
    showText.innerText = `💻 You Lose! ${capitalize(computerChoice)} beats ${playerChoice}.`;
    showText.style.color = "#e74c3c"; 
  }

  updateScore();
}


function resetGame() {
  playerScore = 0;
  computerScore = 0;
  playerDisplay.innerText = "—";
  computerDisplay.innerText = "—";
  showText.innerText = "Let's Play!";
  showText.style.color = "var(--primary-dark)";
  updateScore();
}

function updateScore() {
  playerScoreDisplay.innerText = playerScore;
  computerScoreDisplay.innerText = computerScore;
}


function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
