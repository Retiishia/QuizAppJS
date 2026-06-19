const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("next");
const progress = document.getElementById("progress");
const scoreElement = document.getElementById("score");

let currentQuestion = 0;
let score = 0;
let answered = false;

const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Markup Language",
      "Home Text Markup Language",
    ],
    correct: 0,
  },
  {
    question: "What does CSS stand for?",
    answers: [
      "Computer Style Sheets",
      "Creative Style System",
      "Cascading Style Sheets",
      "Colorful Style Sheets",
    ],
    correct: 2,
  },
  {
    question: "Which language is used to add interactivity to a website?",
    answers: [
      "HTML", 
      "CSS", 
      "JavaScript", 
      "SQL"
    ],
    correct: 2,
  },
  {
    question: "Which method is used to select an element by its ID?",
    answers: [
      "querySelectorAll()",
      "getElementsByClassName()",
      "getElementById()",
      "createElement()",
    ],
    correct: 2,
  },
  {
    question: "Which keyword allows a variable to be reassigned?",
    answers: [
      "const",
      "let",
      "static",
      "final"
    ],
    correct: 1,
  },
];

function showQuestion() {
  if (currentQuestion >= questions.length) {
    showResult();
    return;
  }

  answered = false;

  questionElement.textContent = questions[currentQuestion].question;
  answersElement.innerHTML = "";

  questions[currentQuestion].answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.textContent = answer;

    button.addEventListener("click", () => {
      checkAnswer(index);
    });

    answersElement.appendChild(button);
  });
}

showQuestion();

function checkAnswer(selectedIndex) {
  if (answered) return;

  answered = true;

  if (selectedIndex === questions[currentQuestion].correct) {
    score++;
    const buttons = answersElement.querySelectorAll("button");
    buttons[selectedIndex].classList.add("correct");
  } else {
    const buttons = answersElement.querySelectorAll("button");
    buttons[selectedIndex].classList.add("wrong");
  }
}

function showResult() {
  questionElement.textContent = `Your score: ${score}/${questions.length}`;

  answersElement.innerHTML = "";

  nextButton.textContent = "Restart";
}

nextButton.addEventListener("click", () => {
  if (currentQuestion >= questions.length) {
    currentQuestion = 0;
    score = 0;
    answered = false;

    nextButton.textContent = "Next";

    showQuestion();
    return;
  }

  if (!answered) {
    alert("Please select an answer before proceeding.");
    return;
  }

  progress.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  scoreElement.textContent = `Score: ${score}`;

  currentQuestion++;
  showQuestion();
});
