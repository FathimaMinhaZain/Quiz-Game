// dom elements

const startScreen = document.getElementById('start-screen')
const quizScreen = document.getElementById('quiz-screen')
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// Quiz questions t1
// const quizQuestions = [
//   {
//     question: "What is the capital of France?",
//     answers: [
//       { text: "London", correct: false },
//       { text: "Berlin", correct: false },
//       { text: "Paris", correct: true },
//       { text: "Madrid", correct: false },
//     ],
//   },
//   {
//     question: "Which planet is known as the Red Planet?",
//     answers: [
//       { text: "Venus", correct: false },
//       { text: "Mars", correct: true },
//       { text: "Jupiter", correct: false },
//       { text: "Saturn", correct: false },
//     ],
//   },
//   {
//     question: "What is the largest ocean on Earth?",
//     answers: [
//       { text: "Atlantic Ocean", correct: false },
//       { text: "Indian Ocean", correct: false },
//       { text: "Arctic Ocean", correct: false },
//       { text: "Pacific Ocean", correct: true },
//     ],
//   },
//   {
//     question: "Which of these is NOT a programming language?",
//     answers: [
//       { text: "Java", correct: false },
//       { text: "Python", correct: false },
//       { text: "Banana", correct: true },
//       { text: "JavaScript", correct: false },
//     ],
//   },
//   {
//     question: "What is the chemical symbol for gold?",
//     answers: [
//       { text: "Go", correct: false },
//       { text: "Gd", correct: false },
//       { text: "Au", correct: true },
//       { text: "Ag", correct: false },
//     ],
//   },
// ];

// marvel quiz t2
const quizQuestions = [
  {
    question: "Who was the first Avenger in Marvel Comics?",
    answers: [
      { text: "Captain America", correct: true },
      { text: "Iron Man", correct: false },
      { text: "Thor", correct: false },
      { text: "Hulk", correct: false },
    ],
  },
  {
    question: "What is Spider-Man’s real name?",
    answers: [
      { text: "Peter Parker", correct: true },
      { text: "Ben Reilly", correct: false },
      { text: "Miles Morales", correct: false },
      { text: "Flash Thompson", correct: false },
    ],
  },
  {
    question: "What metal is Captain America’s shield made of?",
    answers: [
      { text: "Vibranium", correct: true },
      { text: "Adamantium", correct: false },
      { text: "Titanium", correct: false },
      { text: "Uru", correct: false },
    ],
  },
  {
    question: "Who is the Norse god of mischief?",
    answers: [
      { text: "Loki", correct: true },
      { text: "Thor", correct: false },
      { text: "Odin", correct: false },
      { text: "Hela", correct: false },
    ],
  },
    {
    question: "Who founded the X-Men?",
    answers: [
      { text: "Charles Xavier (Professor X)", correct: true },
      { text: "Magneto", correct: false },
      { text: "Wolverine", correct: false },
      { text: "Cyclops", correct: false },
    ],
  },
];

// quiz state variables

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners

startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', restartQuiz);


function startQuiz() {
    // reset vars

    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = score;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();


}

function showQuestion() {
    // reset vars
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1; // 'question 1 of 5' part

    const progressPercent = (currentQuestionIndex/quizQuestions.length)*100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question;

    answersContainer.innerHTML = ""; //to skip to next qs first clear the before

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add('answer-btn');

        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer);

        answersContainer.appendChild(button);
    });
}

function selectAnswer(event) {
    if(answersDisabled) return //optimization check
    answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true"

    // to use forEach, convert answersContainer.children to array
    Array.from(answersContainer.children).forEach(button => {
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if(button === selectedButton) {  //else if used so that only the right and wrong ans are shown
            button.classList.add("incorrect");
        }
    });

    if(isCorrect){
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQuestionIndex++;

        // check for more qs or quiz over
        if(currentQuestionIndex < quizQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    },1000)
}

function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;

    const percentage = (score/quizQuestions.length)*100;

    if (percentage === 100) {
        resultMessage.textContent = "Perfect! You’re worthy of the Mjolnir!";
    } else if (percentage >= 80) {
        resultMessage.textContent = "Great job! Iron Man is actively trying to recruit you!";
    } else if (percentage >= 60) {
        resultMessage.textContent = "Good effort! You’re on your way to joining the Avengers!";
    } else if (percentage >= 40) {
        resultMessage.textContent = "Not bad! More training with Doctor Strange might help";
    } else {
        resultMessage.textContent = "Keep trying! Even heroes have to start somewhere";
    }
}

function restartQuiz() {
    resultScreen.classList.remove("active");
    startQuiz();
}