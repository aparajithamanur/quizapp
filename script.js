let questions = [
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5"],
        answer: "4"
    },
    {
        question: "Capital of India?",
        options: ["Delhi", "Mumbai", "Chennai"],
        answer: "Delhi"
    },
    {
        question: "HTML stands for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "None"],
        answer: "Hyper Text Markup Language"
    }
];

let currentIndex = 0;
let score = 0;

function loadQuestion() {
    let q = questions[currentIndex];
    document.getElementById("question").innerText = q.question;

    let optionsHTML = "";
    q.options.forEach(option => {
        optionsHTML += `<div>
            <input type="radio" name="option" value="${option}"> ${option}
        </div>`;
    });

    document.getElementById("options").innerHTML = optionsHTML;
}

function nextQuestion() {
    let selected = document.querySelector('input[name="option"]:checked');

    if (selected) {
        if (selected.value === questions[currentIndex].answer) {
            score++;
        }

        currentIndex++;

        if (currentIndex < questions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    } else {
        alert("Please select an option!");
    }
}

function showResult() {
    document.querySelector(".quiz-container").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");
    document.getElementById("score").innerText = score;
}

function restartQuiz() {
    currentIndex = 0;
    score = 0;
    document.getElementById("result").classList.add("hidden");
    document.querySelector(".quiz-container").classList.remove("hidden");
    loadQuestion();
}

loadQuestion();