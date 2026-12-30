
const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which language is used for styling web pages?",
        answers: [
            "Python",
            "CSS",
            "Java",
            "C++"
        ],
        correct: 1
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        answers: [
            "int",
            "string",
            "let",
            "define"
        ],
        correct: 2
    },
    {
        question: "Which tag is used to create a hyperlink?",
        answers: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        correct: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        answers: [
            "//",
            "**",
            "##",
            "<!-- -->"
        ],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
let answered = false;

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const timerElement = document.getElementById("timer");
const questionNumber = document.getElementById("question-number");
const progress = document.getElementById("progress");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    quizBox.classList.remove("hide");
    resultBox.classList.add("hide");

    showQuestion();
}

function showQuestion() {
    resetState();

    let question = questions[currentQuestion];

    questionNumber.innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionElement.innerText = question.question;

    progress.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.innerText = answer;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        answerButtons.appendChild(button);
    });

    startTimer();
}

function resetState() {
    clearInterval(timerInterval);
    answerButtons.innerHTML = "";
    nextButton.style.display = "none";
    answered = false;
}

function startTimer() {
    timeLeft = 15;
    timerElement.innerText = `Time: ${timeLeft}s`;

    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.innerText = `Time: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            selectAnswer(-1, null);
        }
    }, 1000);
}

function selectAnswer(selectedIndex, selectedButton) {
    if (answered) return;

    answered = true;
    clearInterval(timerInterval);

    const correctAnswer = questions[currentQuestion].correct;
    const buttons = answerButtons.children;

    if (selectedIndex === correctAnswer) {
        score++;
    }

    Array.from(buttons).forEach((button, index) => {
        button.disabled = true;

        if (index === correctAnswer) {
            button.classList.add("correct");
        } else if (index === selectedIndex) {
            button.classList.add("wrong");
        }
    });

    nextButton.style.display = "block";
    nextButton.innerText =
        currentQuestion === questions.length - 1
            ? "Show Result"
            : "Next Question";
}

nextButton.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    clearInterval(timerInterval);

    quizBox.classList.add("hide");
    resultBox.classList.remove("hide");

    progress.style.width = "100%";

    document.getElementById("score").innerText =
        `Your Score: ${score} / ${questions.length}`;

    let percentage = (score / questions.length) * 100;

    document.getElementById("message").innerText =
        percentage >= 80
            ? "Excellent! Great job!"
            : percentage >= 50
            ? "Good effort! Keep practicing!"
            : "Keep learning and try again!";
}

function restartQuiz() {
    startQuiz();
}

startQuiz();
