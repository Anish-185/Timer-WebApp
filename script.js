const quiz = [
  {
    question: "Which language is used for web page interactivity?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    answer: "JavaScript"
  },
  {
    question: "Which tag creates a heading?",
    options: ["<p>", "<h1>", "<img>", "<a>"],
    answer: "<h1>"
  },
  {
    question: "Which CSS property is used to change text color?",
    options: ["font-color", "text-color", "color", "background-color"],
    answer: "color"
  },
  {
    question: "Inside which HTML element do we put JavaScript code?",
    options: ["<script>", "<js>", "<javascript>", "<scripting>"],
    answer: "<script>"
  }
];

let index = 0;
let score = 0;
let time = 30;
let timerInterval;

const question = document.getElementById("question");
const options = document.getElementById("options");
const result = document.getElementById("result");
const timerElement = document.getElementById("timer");

function loadQuestion() {
  
  question.textContent = quiz[index].question;
  options.innerHTML = "";

  quiz[index].options.forEach(option => {
   
    const label = document.createElement("label");
    const radio = document.createElement("input");
    
    radio.type = "radio";
    radio.name = "ans";
    radio.value = option;

    label.appendChild(radio);
    label.appendChild(document.createTextNode(` ${option}`));
    options.appendChild(label);
    options.appendChild(document.createElement("br"));
  });
}

function nextQuestion() {
  const selected = document.querySelector('input[name="ans"]:checked');

  if (selected && selected.value === quiz[index].answer) {
    score++;
  }

  index++;

  if (index < quiz.length) {
    loadQuestion();
  } else {

    clearInterval(timerInterval);
    
    result.textContent = "Your Score: " + score + "/" + quiz.length;
    question.textContent = "";
    options.innerHTML = "";
  }
}

loadQuestion();

timerInterval = setInterval(function() {
  time--;
  if (timerElement) {
    timerElement.textContent = "Time: " + time;
  }

  if (time <= 0) {
    clearInterval(timerInterval);
    result.textContent = "Time Over! Score: " + score + "/" + quiz.length;
    question.textContent = "";
    options.innerHTML = "";
  }
}, 1000);