const quizData = [
  { question: "What is 5 + 3?",  options: ["6", "7", "8", "9"],  answerIndex: 2 },
  { question: "What is 10 - 4?", options: ["5", "6", "7", "8"],  answerIndex: 1 },
  { question: "What is 6 * 2?",  options: ["10", "11", "12", "13"], answerIndex: 2 },
  { question: "What is 16 / 4?", options: ["2", "3", "4", "5"],  answerIndex: 2 }
];
const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-button");
const quizContainer = document.getElementById("quiz-container");
const scoreContainer = document.getElementById("score-container");
const scoreEl = document.getElementById("score");
const restartButton = document.getElementById("restart-button");
let currentQuestionIndex = 0;
let score = 0;
let answered = false;
function loadQuestion() {
  answered = false;
  nextButton.disabled = true;
  optionsContainer.innerHTML = "";
  const currentQuestion = quizData[currentQuestionIndex];
  questionContainer.textContent = currentQuestion.question;
  currentQuestion.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.addEventListener("click", () => selectOption(index));
    optionsContainer.appendChild(btn);
  });
}
function selectOption(selectedIndex) {
  if (answered) return;
  answered = true;
  nextButton.disabled = false;
  const correctIndex = quizData[currentQuestionIndex].answerIndex;
  const buttons = optionsContainer.querySelectorAll("button");
  buttons.forEach(b => b.disabled = true);
  if (selectedIndex === correctIndex) {
    score++;
    buttons[selectedIndex].classList.add("correct");
  } else {
    buttons[selectedIndex].classList.add("wrong");
    buttons[correctIndex].classList.add("correct");
  }
}
nextButton.addEventListener("click", () => {
  if (!answered) return;

  currentQuestionIndex++;
  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    quizContainer.classList.add("hidden");
    scoreContainer.classList.remove("hidden");
    scoreEl.textContent = `${score} / ${quizData.length}`;
  }
});
restartButton.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  scoreContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");

  loadQuestion();
});
loadQuestion();
