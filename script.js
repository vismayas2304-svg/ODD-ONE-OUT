
const levels = [
  {
    name: "Level 1 - Fruits",
    questions: [
      { items: ["🍎", "🍎", "🍌", "🍎"], answer: 2, odd: "Banana" },
      { items: ["🍇", "🍇", "🍇", "🍊"], answer: 3, odd: "Orange" },
      { items: ["🍓", "🥕", "🍓", "🍓"], answer: 1, odd: "Carrot" },
      { items: ["🍉", "🍉", "🍍", "🍉"], answer: 2, odd: "Pineapple" }
    ]
  },
  {
    name: "Level 2 - Animals",
    questions: [
      { items: ["🐶", "🐶", "🐱", "🐶"], answer: 2, odd: "Cat" },
      { items: ["🐟", "🐟", "🐦", "🐟"], answer: 2, odd: "Bird" },
      { items: ["🐘", "🦁", "🐘", "🐘"], answer: 1, odd: "Lion" },
      { items: ["🐸", "🐸", "🐸", "🐰"], answer: 3, odd: "Rabbit" }
    ]
  },
  {
    name: "Level 3 - Shapes",
    questions: [
      { items: ["🔴", "🔴", "🔺", "🔴"], answer: 2, odd: "Triangle" },
      { items: ["⭐", "⭐", "❤️", "⭐"], answer: 2, odd: "Heart" },
      { items: ["🟦", "🟦", "🟢", "🟦"], answer: 2, odd: "Green circle" },
      { items: ["⬛", "⬛", "⬛", "🔶"], answer: 3, odd: "Diamond" }
    ]
  }
];

let currentLevel = 0;
let currentQuestion = 0;
let score = 0;
let muted = false;
let answered = false;

const options = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");

function speak(text) {
  if (muted || !("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const message = new SpeechSynthesisUtterance(text);
  message.lang = "en-IN";
  message.rate = 0.85;

  window.speechSynthesis.speak(message);
}

function repeatQuestion() {
  speak("Find the odd one out. Look carefully at the four pictures.");
}

function toggleMute() {
  muted = !muted;

  document.getElementById("muteButton").textContent =
    muted ? "🔊 Unmute" : "🔇 Mute";

  if (muted && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  } else {
    repeatQuestion();
  }
}

function loadQuestion() {
  answered = false;

  const levelData = levels[currentLevel];
  const questionData = levelData.questions[currentQuestion];

  document.getElementById("level").textContent = levelData.name;
  document.getElementById("question").textContent =
    `Question ${currentQuestion + 1} of 4`;

  document.getElementById("score").textContent = `Score: ${score}`;

  const totalQuestions = currentLevel * 4 + currentQuestion;
  document.getElementById("progress").style.width =
    `${(totalQuestions / 12) * 100}%`;

  document.getElementById("instruction").textContent =
    "Find the odd one out! 👀";

  feedback.textContent = "Choose the different picture.";
  nextButton.disabled = true;
  nextButton.textContent = "Next Question ➜";

  options.innerHTML = "";

  questionData.items.forEach((item, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.innerHTML = `<div>${item}</div><span>Picture ${index + 1}</span>`;

    button.addEventListener("click", () => checkAnswer(index));

    options.appendChild(button);
  });

  setTimeout(repeatQuestion, 400);
}

function checkAnswer(selectedIndex) {
  if (answered) return;

  const questionData =
    levels[currentLevel].questions[currentQuestion];

  const buttons = document.querySelectorAll(".option");
  answered = true;

  buttons.forEach(button => button.disabled = true);

  if (selectedIndex === questionData.answer) {
    score++;
    buttons[selectedIndex].classList.add("correct");
    feedback.textContent = "🎉 Correct! Great job!";
    speak("Correct! Great job!");
  } else {
    buttons[selectedIndex].classList.add("wrong");
    buttons[questionData.answer].classList.add("correct");
    feedback.textContent = `Good try! The odd one is ${questionData.odd}.`;
    speak(`Good try! The odd one is ${questionData.odd}.`);
  }

  document.getElementById("score").textContent = `Score: ${score}`;
  nextButton.disabled = false;
}

function nextQuestion() {
  if (!answered) return;

  currentQuestion++;

  if (currentQuestion >= 4) {
    currentLevel++;

    if (currentLevel >= levels.length) {
      showFinalScreen();
      return;
    }

    currentQuestion = 0;
  }

  loadQuestion();
}

function showFinalScreen() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  document.getElementById("progress").style.width = "100%";
  document.getElementById("options").classList.add("hidden");
  document.getElementById("instruction").classList.add("hidden");
  document.getElementById("feedback").classList.add("hidden");
  document.querySelector(".controls").classList.add("hidden");
  document.getElementById("nextButton").classList.add("hidden");

  document.getElementById("finalScore").textContent =
    `Your score is ${score} out of 12!`;

  document.getElementById("finalScreen").classList.remove("hidden");

  speak("Amazing work! You completed all three levels. You are a superstar!");
}

function restartGame() {
  currentLevel = 0;
  currentQuestion = 0;
  score = 0;

  document.getElementById("options").classList.remove("hidden");
  document.getElementById("instruction").classList.remove("hidden");
  document.getElementById("feedback").classList.remove("hidden");
  document.querySelector(".controls").classList.remove("hidden");
  document.getElementById("nextButton").classList.remove("hidden");
  document.getElementById("finalScreen").classList.add("hidden");

  loadQuestion();
}

loadQuestion();
