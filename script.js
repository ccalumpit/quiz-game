// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const ansContainer = document.getElementById("ans-container");
const curQuestionSpan = document.getElementById("current-q");
const totalQuestionSpan = document.getElementById("total-q");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMes = document.getElementById("result-mes");
const restartBtn = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");


//Quiz Data
const quizQuestions = [
    {
        question: "Habadabadu?",
        answers: [
            {text:"Davao", correct:false},
            {text:"Hababu", correct:true},
            {text:"AAHH", correct:false},
            {text:"EEHH", correct:false},
        ]
    },
    {
        question: "Hebadubadee?",
        answers: [
            {text:"Manila", correct:false},
            {text:"Habibi", correct:false},
            {text:"Habebe", correct:true},
            {text:"ngi", correct:false},
        ]
    },
    {
        question: "Where is Davao City?",
        answers: [
            {text:"Guam", correct:false},
            {text:"Ivory Coast", correct:false},
            {text:"Switzerland", correct:false},
            {text:"Philippines", correct:true},
        ]
    },
    {
        question: "Who is Cindy?",
        answers: [
            {text:"Mariel", correct:true},
            {text:"Jan", correct:false},
            {text:"Sofia", correct:false},
            {text:"Shawn", correct:false},
        ]
    },
    {
        question: "If a giraffe wore sunglasses and tried to sneak into a movie theater pretending to be a very tall human, what would give it away first?If a giraffe wore sunglasses and tried to sneak into a movie theater pretending to be a very tall human, would the ticket clerk notice first because of the giraffe’s long neck… or because it ordered 40 buckets of popcorn at once?",
        answers: [
            {text:"The giraffe’s neck sticking out three rows above everyone else", correct:true},
            {text:" The suspicious order of 40 buckets of popcorn", correct:false},
            {text:" The fact that it tried to pay with leaves instead of money", correct:false},
            {text:" The loud “Moo” it accidentally made, forgetting it’s not a cow", correct:false},
        ]
    },
]

//Quiz State Variables
let curQuesIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//Event Listeners
startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);

//Functions
function startQuiz(){
    console.log("Quiz Started");

    curQuesIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion(){
    answersDisabled = false;
    const curQuestion = quizQuestions[curQuesIndex];
    curQuestionSpan.textContent = curQuesIndex + 1;

    const progressPercent = ((curQuesIndex) / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = curQuestion.question;
    ansContainer.innerHTML = "";

    curQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("ans-btn");

        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer);

        ansContainer.appendChild(button);       
    })
}

//Answer Selection
function selectAnswer(event) {
    console.log("Answer Selected");

    if (answersDisabled) return;
    answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    Array.from(ansContainer.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        } else {
            button.classList.add("incorrect");
        }
    })

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        curQuesIndex++;

        if (curQuesIndex < quizQuestions.length) {
            showQuestion();
        } else {
            showResult();
    }
}, 1000);
}

function showResult(){
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    const video = document.getElementById("result-video");
    video.currentTime = 0;
    video.play();

    finalScoreSpan.textContent = score;

    const percentage = (score / quizQuestions.length) * 100;

    if (percentage === 100) {
        resultMes.textContent = "perfect!";
    } else if (percentage >= 80) {
        resultMes.textContent = "nayswan!";
    } else if (percentage >= 60) {
        resultMes.textContent = "okeyyy!";
    } else if (percentage >= 40) {
        resultMes.textContent = "study!";
    }
}


function restartQuiz(){
    resultScreen.classList.remove("active");
    startScreen.classList.add("active");

    document.getElementById("restart-btn").addEventListener("click", () => {
        const video = document.getElementById("result-video");
        video.pause();
    });

    startQuiz();
}
