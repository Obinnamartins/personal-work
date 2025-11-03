// === Hamburger Menu ===
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
  hamburger.classList.toggle("open");
});

// === Live Greeting ===
const nameInput = document.getElementById("nameInput");
const greeting = document.getElementById("greeting");

nameInput.addEventListener("input", () => {
  const name = nameInput.value.trim();
  greeting.innerText = name ? `Hello ${name}!`:  "Hello, friend!";
});

// === Mood Box Grow/Shrink ===
const moodBox = document.getElementById("moodBox");
const growBtn = document.getElementById("growBtn");
const shrinkBtn = document.getElementById("shrinkBtn");

let boxSize = 150;

growBtn.addEventListener("click", () => {
  boxSize += 20;
  moodBox.style.width = `${boxSize}px`;
  moodBox.style.height = `${boxSize}px`;
});

shrinkBtn.addEventListener("click", () => {
  if (boxSize > 60) {
    boxSize -= 20;
    moodBox.style.width = `${boxSize}px`;
    moodBox.style.height = `${boxSize}px`;
  }
});

// === Day/Night Mode ===
const toggleModeBtn = document.getElementById("toggleModeBtn");

toggleModeBtn.addEventListener("click", () => {
  const body = document.body;
  const isDark = body.style.backgroundColor === "black";

  if (isDark) {
    body.style.backgroundColor = "white";
    body.style.color = "black";
  } else {
    body.style.backgroundColor = "black";
    body.style.color = "white";
  }
});

// === Secret Message Toggle ===
const showSecretBtn = document.getElementById("showSecretBtn");
const secretMessage = document.getElementById("secretMessage");

showSecretBtn.addEventListener("click", () => {
  if (secretMessage.style.display === "none") {
    secretMessage.style.display = "block";
    showSecretBtn.innerText = "Hide Secret";
  } else {
    secretMessage.style.display = "none";
    showSecretBtn.innerText = "Show Secret";
  }
});
