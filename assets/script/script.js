const words = [
  "dinosaur",
  "love",
  "pineapple",
  "calendar",
  "robot",
  "building",
  "population",
  "weather",
  "bottle",
  "history",
  "dream",
  "character",
  "money",
  "absolute",
  "discipline",
  "machine",
  "accurate",
  "connection",
  "rainbow",
  "bicycle",
  "eclipse",
  "calculator",
  "trouble",
  "watermelon",
  "developer",
  "philosophy",
  "database",
  "periodic",
  "capitalism",
  "abominable",
  "component",
  "future",
  "pasta",
  "microwave",
  "jungle",
  "wallet",
  "canada",
  "coffee",
  "beauty",
  "agency",
  "chocolate",
  "eleven",
  "technology",
  "alphabet",
  "knowledge",
  "magician",
  "professor",
  "triangle",
  "earthquake",
  "baseball",
  "beyond",
  "evolution",
  "banana",
  "perfumer",
  "computer",
  "management",
  "discovery",
  "ambition",
  "music",
  "eagle",
  "crown",
  "chess",
  "laptop",
  "bedroom",
  "delivery",
  "enemy",
  "button",
  "superman",
  "library",
  "unboxing",
  "bookstore",
  "language",
  "homework",
  "fantastic",
  "economy",
  "interview",
  "awesome",
  "challenge",
  "science",
  "mystery",
  "famous",
  "league",
  "memory",
  "leather",
  "planet",
  "software",
  "update",
  "yellow",
  "keyboard",
  "window",
];

const GAME_SECONDS = 20;
const MAX_SCORES = 10;
const STORAGE_KEY = "highScores";

class Score {
  #date;
  #hits;
  #wpm;
  #percentage;

  constructor(date, hits, wpm, percentage) {
    this.#date = date;
    this.#hits = hits;
    this.#wpm = wpm;
    this.#percentage = percentage;
  }

  get date() {
    return this.#date;
  }

  get hits() {
    return this.#hits;
  }

  get wpm() {
    return this.#wpm;
  }

  get percentage() {
    return this.#percentage;
  }

  // Private fields are skipped by JSON.stringify, so spell them out.
  toJSON() {
    return {
      date: this.#date,
      hits: this.#hits,
      wpm: this.#wpm,
      percentage: this.#percentage,
    };
  }
}

let currentWord = "";
let hits = 0;
let keystrokes = 0;
let correctKeystrokes = 0;
let timer;
let seconds = GAME_SECONDS;
let isPlaying = false;

const wordDisplay = document.getElementById("word");
const userInput = document.getElementById("user-input");
const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start-btn");
const scoreDisplay = document.getElementById("score");
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("closePopup");
const playAgainBtn = document.getElementById("play-again-btn");
const clearScoresBtn = document.getElementById("clear-scores-btn");

const popupDate = document.getElementById("popup-date");
const popupHits = document.getElementById("popup-hits");
const popupWpm = document.getElementById("popup-wpm");
const popupPercentage = document.getElementById("popup-percentage");

const buttonSound = new Audio("./assets/audio/button-click.wav");
const pingSound = new Audio("./assets/audio/ping-sound.mp3");
let backgroundSound = null; // large file, so it's only loaded when a game starts

const highScoresList = document.getElementById("highScoresList");

function playSound(sound) {
  sound.currentTime = 0;
  sound.play().catch(() => {});
}

function loadScores() {
  try {
    const scores = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(scores) ? scores : [];
  } catch {
    return [];
  }
}

function updateHighScore() {
  const scoreArr = loadScores();
  highScoresList.innerHTML = "";
  if (scoreArr.length === 0) {
    const li = document.createElement("li");
    li.className = "no-scores";
    li.textContent = "No games have been played";
    highScoresList.appendChild(li);
    clearScoresBtn.hidden = true;
    return;
  }
  clearScoresBtn.hidden = false;
  scoreArr.forEach((p, ind) => {
    const li = document.createElement("li");
    li.className = "highScoresItem";
    const wpm = p.wpm ?? p.hits * (60 / GAME_SECONDS);
    li.innerHTML = `<span>#${ind + 1}</span><span>${p.hits} words</span><span>${wpm} wpm</span><span class="muted">${p.date ?? ""}</span>`;
    highScoresList.appendChild(li);
  });
}

function randomWord() {
  let next;
  do {
    next = words[Math.floor(Math.random() * words.length)];
  } while (next === currentWord);
  return next;
}

function resetRound() {
  clearInterval(timer);
  hits = 0;
  keystrokes = 0;
  correctKeystrokes = 0;
  seconds = GAME_SECONDS;
  timerDisplay.textContent = seconds;
  scoreDisplay.textContent = "Hits: 0";
  userInput.value = "";
  userInput.classList.remove("typo");
}

// Start a new game, or restart one that's running (a restart isn't saved).
function startGame() {
  playSound(buttonSound);
  popup.style.display = "none";
  resetRound();

  if (!backgroundSound) {
    backgroundSound = new Audio("./assets/audio/bg.wav");
    backgroundSound.loop = true;
    backgroundSound.volume = 0.3;
  }
  backgroundSound.play().catch(() => {});

  isPlaying = true;
  startBtn.textContent = "Restart";
  userInput.disabled = false;
  userInput.focus();

  currentWord = randomWord();
  showWord(currentWord);

  timer = setInterval(() => {
    seconds--;
    timerDisplay.textContent = seconds;
    if (seconds <= 0) {
      endGame();
    }
  }, 1000);
}

// Function to show a word
function showWord(word) {
  wordDisplay.textContent = word;
}

// Count keystrokes that keep the input on track, for the accuracy score.
function trackKeystroke(event) {
  if (!isPlaying || event.inputType === "deleteContentBackward") return;
  keystrokes++;
  const typed = userInput.value.trim().toLowerCase();
  const onTrack = currentWord.startsWith(typed);
  if (onTrack) correctKeystrokes++;
  userInput.classList.toggle("typo", !onTrack);
}

// Function to check input
function checkInput(event) {
  if (!isPlaying) return;
  trackKeystroke(event);
  const typedWord = userInput.value.trim().toLowerCase();

  if (typedWord === currentWord) {
    playSound(pingSound);
    hits++;
    scoreDisplay.textContent = `Hits: ${hits}`;
    userInput.value = "";
    userInput.classList.remove("typo");
    currentWord = randomWord();
    showWord(currentWord);
  }
}

// Function to end the game
function endGame() {
  clearInterval(timer);
  isPlaying = false;
  startBtn.textContent = "Start";
  if (backgroundSound) backgroundSound.pause();

  const wpm = Math.round(hits * (60 / GAME_SECONDS));
  const accuracy = keystrokes === 0 ? 0 : (correctKeystrokes / keystrokes) * 100;
  const percentage = accuracy.toFixed(1) + "%";
  const date = new Date().toLocaleDateString();
  const score = new Score(date, hits, wpm, percentage);

  popupDate.textContent = `Date: ${score.date}`;
  popupHits.textContent = `Hits: ${score.hits}`;
  popupWpm.textContent = `Speed: ${score.wpm} words per minute`;
  popupPercentage.textContent = `Accuracy: ${score.percentage}`;

  // Keep the 10 best games, most hits first.
  const scores = [...loadScores(), score.toJSON()]
    .sort((a, b) => b.hits - a.hits)
    .slice(0, MAX_SCORES);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));

  openPopup();
  updateHighScore();
}

function openPopup() {
  popup.style.display = "block"; // Display the popup
  userInput.disabled = true;
  userInput.value = "";
  userInput.classList.remove("typo");
  playAgainBtn.focus();
}

// Function to close the popup
function closePopup() {
  popup.style.display = "none"; // Hide the popup
  scoreDisplay.textContent = "Hits: 0";
  wordDisplay.textContent = "";
  timerDisplay.textContent = GAME_SECONDS;
  startBtn.focus();
}

//disable the input until a game starts
userInput.disabled = true;
updateHighScore();

// Event listeners
startBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);
closeBtn.addEventListener("click", closePopup);
userInput.addEventListener("input", checkInput);
popup.addEventListener("click", (e) => {
  if (e.target === popup) closePopup();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && popup.style.display === "block") closePopup();
});
clearScoresBtn.addEventListener("click", () => {
  if (confirm("Clear all saved scores?")) {
    localStorage.removeItem(STORAGE_KEY);
    updateHighScore();
  }
});
