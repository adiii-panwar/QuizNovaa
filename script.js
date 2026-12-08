
// ==========================================
// QUIZNOVA - QUESTION DATABASE
// Format: [Question, Four Options, Correct Answer Index]
// ==========================================

const questionBank = {

    general: [
        ["What is the capital of Australia?",
            ["Sydney", "Canberra", "Melbourne", "Perth"], 1],

        ["Which is the largest ocean on Earth?",
            ["Atlantic", "Indian", "Pacific", "Arctic"], 2],

        ["Who wrote the play Hamlet?",
            ["William Shakespeare", "Charles Dickens", "Mark Twain", "Jane Austen"], 0],

        ["Which country is home to the Eiffel Tower?",
            ["Italy", "Germany", "Spain", "France"], 3],

        ["How many continents are commonly recognized?",
            ["Five", "Six", "Seven", "Eight"], 2],

        ["What is the currency of Japan?",
            ["Won", "Yen", "Dollar", "Yuan"], 1],

        ["Which is the largest hot desert in the world?",
            ["Gobi", "Thar", "Sahara", "Kalahari"], 2],

        ["Who painted the Mona Lisa?",
            ["Pablo Picasso", "Vincent van Gogh", "Michelangelo", "Leonardo da Vinci"], 3],

        ["Which country is known as the Land of the Rising Sun?",
            ["China", "Japan", "India", "Thailand"], 1],

        ["What is the national animal of India?",
            ["Lion", "Elephant", "Bengal Tiger", "Leopard"], 2],

        ["Which is the smallest continent by land area?",
            ["Europe", "Australia", "Africa", "South America"], 1],

        ["In which country are the Pyramids of Giza located?",
            ["Egypt", "Greece", "Mexico", "Iraq"], 0],

        ["How many rings are on the Olympic symbol?",
            ["Four", "Six", "Seven", "Five"], 3],

        ["Which is the tallest mountain above sea level?",
            ["K2", "Mount Everest", "Kilimanjaro", "Mount Fuji"], 1],

        ["What is the capital of Canada?",
            ["Toronto", "Vancouver", "Ottawa", "Montreal"], 2]
    ],

    science: [
        ["Which planet is known as the Red Planet?",
            ["Venus", "Mars", "Jupiter", "Saturn"], 1],

        ["What is the chemical formula for water?",
            ["CO2", "O2", "H2O", "NaCl"], 2],

        ["Which gas do plants absorb during photosynthesis?",
            ["Oxygen", "Hydrogen", "Nitrogen", "Carbon dioxide"], 3],

        ["How many bones are typically in an adult human body?",
            ["206", "208", "201", "212"], 0],

        ["What is the largest organ in the human body?",
            ["Heart", "Liver", "Skin", "Lungs"], 2],

        ["What force keeps planets in orbit around the Sun?",
            ["Magnetism", "Gravity", "Friction", "Electricity"], 1],

        ["Which part of a cell contains most of its genetic material?",
            ["Nucleus", "Cell membrane", "Ribosome", "Cytoplasm"], 0],

        ["What is the chemical symbol for gold?",
            ["Ag", "Fe", "Go", "Au"], 3],

        ["Which planet is the largest in our solar system?",
            ["Earth", "Saturn", "Jupiter", "Neptune"], 2],

        ["At standard atmospheric pressure, water boils at what temperature?",
            ["50°C", "100°C", "90°C", "120°C"], 1],

        ["Which blood cells primarily transport oxygen?",
            ["White blood cells", "Platelets", "Red blood cells", "Stem cells"], 2],

        ["What is the SI unit of electric current?",
            ["Volt", "Watt", "Ohm", "Ampere"], 3],

        ["Which vitamin can the body produce with sunlight exposure?",
            ["Vitamin D", "Vitamin C", "Vitamin B12", "Vitamin K"], 0],

        ["Which organ pumps blood throughout the human body?",
            ["Brain", "Heart", "Liver", "Kidney"], 1],

        ["What is the approximate speed of light in a vacuum?",
            ["30,000 km/s", "150,000 km/s", "300,000 km/s", "3,000 km/s"], 2]
    ],

    math: [
        ["What is 12 × 8?",
            ["86", "96", "108", "88"], 1],

        ["What is the square root of 144?",
            ["10", "14", "12", "16"], 2],

        ["What is 25% of 200?",
            ["25", "75", "100", "50"], 3],

        ["What is the value of 7²?",
            ["49", "42", "14", "56"], 0],

        ["What is the sum of the interior angles of a triangle?",
            ["90°", "360°", "180°", "270°"], 2],

        ["What is 15 + 6 × 2?",
            ["42", "27", "32", "21"], 1],

        ["Which of these numbers is prime?",
            ["21", "27", "29", "33"], 2],

        ["What is 3/4 expressed as a decimal?",
            ["0.25", "0.50", "0.80", "0.75"], 3],

        ["If x + 7 = 15, what is x?",
            ["8", "7", "9", "6"], 0],

        ["What is the perimeter of a square with side length 6 cm?",
            ["12 cm", "36 cm", "24 cm", "18 cm"], 2],

        ["What is 2 to the power of 5?",
            ["16", "32", "25", "64"], 1],

        ["What is the area of a rectangle measuring 8 cm by 5 cm?",
            ["13 cm²", "26 cm²", "35 cm²", "40 cm²"], 3],

        ["What is the next number: 2, 4, 8, 16, ...?",
            ["32", "24", "20", "30"], 0],

        ["What is the average of 10, 20 and 30?",
            ["15", "25", "20", "30"], 2],

        ["What is 120 divided by 8?",
            ["12", "15", "18", "20"], 1]
    ],

    technology: [
        ["What does HTML stand for?",
            ["Hyper Text Markup Language", "High Tech Modern Language",
             "Hyper Transfer Machine Language", "Home Tool Markup Language"], 0],

        ["Which language is primarily used to style web pages?",
            ["Python", "CSS", "Java", "SQL"], 1],

        ["What does CPU stand for?",
            ["Computer Power Unit", "Central Program Utility",
             "Central Processing Unit", "Control Processing User"], 2],

        ["Who invented the World Wide Web?",
            ["Bill Gates", "Steve Jobs", "Mark Zuckerberg", "Tim Berners-Lee"], 3],

        ["Which of these is an operating system?",
            ["Linux", "HTML", "Google Chrome", "Python"], 0],

        ["What does RAM stand for?",
            ["Read Access Memory", "Random Access Memory",
             "Rapid Application Module", "Remote Access Machine"], 1],

        ["Which language adds interactivity to web pages?",
            ["CSS", "HTML", "JavaScript", "XML"], 2],

        ["What does URL stand for?",
            ["Universal Read Link", "User Resource List",
             "Unified Remote Location", "Uniform Resource Locator"], 3],

        ["Which company developed the Windows operating system?",
            ["Microsoft", "Apple", "Google", "IBM"], 0],

        ["Which digits are used in the binary number system?",
            ["1 and 2", "0 and 1", "0 to 9", "2 and 3"], 1],

        ["What is Git primarily used for?",
            ["Photo editing", "Video streaming", "Version control", "Web browsing"], 2],

        ["What does AI stand for?",
            ["Automated Internet", "Advanced Interface",
             "Applied Information", "Artificial Intelligence"], 3],

        ["Which of these is a web browser?",
            ["Firefox", "Excel", "Windows", "Photoshop"], 0],

        ["What does HTTPS provide compared with ordinary HTTP?",
            ["More storage", "Encrypted communication",
             "Free internet", "Faster processors"], 1],

        ["Which of these is a database query language?",
            ["HTML", "CSS", "SQL", "JPEG"], 2]
    ]
};

// ==========================================
// APPLICATION STATE
// ==========================================

const TOTAL_QUESTIONS = 10;
const TIME_LIMIT = 15;

let selectedCategory = "mixed";
let quizQuestions = [];
let currentIndex = 0;
let score = 0;
let wrongAnswers = 0;
let timedOut = 0;
let timeLeft = TIME_LIMIT;
let timerInterval = null;
let deadline = 0;
let answered = false;
let currentScreen = "home-screen";

const categoryNames = {
    general: "General Knowledge",
    science: "Science",
    math: "Mathematics",
    technology: "Technology",
    mixed: "Mixed Challenge"
};

const $ = id => document.getElementById(id);

// ==========================================
// HIGH SCORE - LOCAL STORAGE
// ==========================================

function loadHighScore() {
    try {
        const saved = Number(
            localStorage.getItem("quiznova-high-score")
        );

        return Number.isInteger(saved) &&
               saved >= 0 &&
               saved <= TOTAL_QUESTIONS
               ? saved : 0;
    } catch {
        return 0;
    }
}

let highScore = loadHighScore();

$("high-score").textContent = highScore;

function saveHighScore() {
    try {
        localStorage.setItem(
            "quiznova-high-score",
            String(highScore)
        );
        return true;
    } catch {
        return false;
    }
}

// ==========================================
// SCREEN NAVIGATION
// ==========================================

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    $(screenId).classList.add("active");
    currentScreen = screenId;

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });
}

function goHome() {
    if (currentScreen === "quiz-screen") {
        const leave = confirm(
            "Are you sure you want to quit? Your current progress will be lost."
        );

        if (!leave) return;
    }

    clearInterval(timerInterval);
    showScreen("home-screen");
}

// ==========================================
// CATEGORY SELECTION
// ==========================================

document.querySelectorAll(".category").forEach(button => {
    button.addEventListener("click", () => {

        document.querySelectorAll(".category").forEach(item => {
            item.classList.remove("selected");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("selected");
        button.setAttribute("aria-pressed", "true");

        selectedCategory = button.dataset.category;
    });
});

// ==========================================
// RANDOMIZATION - FISHER-YATES SHUFFLE
// ==========================================

function shuffle(array) {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

function generateQuestions() {
    const pool = selectedCategory === "mixed"
        ? Object.values(questionBank).flat()
        : questionBank[selectedCategory];

    return shuffle(pool)
        .slice(0, TOTAL_QUESTIONS)
        .map(([question, options, correctIndex]) => {

            const shuffledOptions = shuffle(
                options.map((text, index) => ({
                    text,
                    correct: index === correctIndex
                }))
            );

            return {
                question,
                options: shuffledOptions
            };
        });
}

// ==========================================
// START QUIZ
// ==========================================

function startQuiz() {
    clearInterval(timerInterval);

    quizQuestions = generateQuestions();

    currentIndex = 0;
    score = 0;
    wrongAnswers = 0;
    timedOut = 0;
    answered = false;

    $("live-score").textContent = score;
    $("category-label").textContent =
        categoryNames[selectedCategory];

    showScreen("quiz-screen");
    displayQuestion();
}

// ==========================================
// DISPLAY QUESTION
// ==========================================

function displayQuestion() {
    clearInterval(timerInterval);

    answered = false;

    const current = quizQuestions[currentIndex];

    $("question-number").textContent =
        String(currentIndex + 1).padStart(2, "0") +
        " / " + TOTAL_QUESTIONS;

    $("question-text").textContent = current.question;

    $("feedback").textContent = "";
    $("feedback").className = "";

    $("next-btn").disabled = true;

    $("next-btn").textContent =
        currentIndex === TOTAL_QUESTIONS - 1
            ? "View Results →"
            : "Next Question →";

    updateProgress(currentIndex);

    const optionsContainer = $("answer-options");
    optionsContainer.replaceChildren();

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "option";

        const letter = document.createElement("span");
        letter.className = "option-letter";
        letter.textContent = String.fromCharCode(65 + index);

        const text = document.createElement("span");
        text.textContent = option.text;

        button.append(letter, text);

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsContainer.appendChild(button);
    });

    startTimer();
}

// ==========================================
// PROGRESS BAR
// ==========================================

function updateProgress(completed) {
    const progress = completed / TOTAL_QUESTIONS * 100;

    $("progress-bar").style.width = progress + "%";

    $("progress-track").setAttribute(
        "aria-valuenow",
        completed
    );
}

// ==========================================
// COUNTDOWN TIMER
// ==========================================

function startTimer() {
    clearInterval(timerInterval);

    timeLeft = TIME_LIMIT;
    deadline = Date.now() + TIME_LIMIT * 1000;

    updateTimerDisplay();

    timerInterval = setInterval(() => {

        timeLeft = Math.max(
            0,
            Math.ceil((deadline - Date.now()) / 1000)
        );

        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            selectAnswer(null);
        }

    }, 100);
}

function updateTimerDisplay() {
    $("time-left").textContent = timeLeft;

    $("timer").classList.toggle(
        "danger",
        timeLeft <= 5 && timeLeft > 0
    );
}

// ==========================================
// ANSWER VALIDATION
// ==========================================

function selectAnswer(selectedIndex) {
    if (answered || currentScreen !== "quiz-screen") return;

    // Prevent accepting answers after the deadline.
    if (Date.now() >= deadline) {
        selectedIndex = null;
        timeLeft = 0;
        updateTimerDisplay();
    }

    answered = true;

    clearInterval(timerInterval);

    $("timer").classList.remove("danger");

    const current = quizQuestions[currentIndex];

    const buttons = document.querySelectorAll(".option");

    const correctIndex = current.options.findIndex(
        option => option.correct
    );

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
            button.querySelector(".option-letter").textContent = "✓";
        }

        if (index === selectedIndex && index !== correctIndex) {
            button.classList.add("wrong");
            button.querySelector(".option-letter").textContent = "✕";
        }
    });

    const feedback = $("feedback");

    if (selectedIndex === null) {

        timedOut++;

        feedback.textContent =
            "⏰ Time's up! Answer: " +
            current.options[correctIndex].text;

        feedback.className = "red";

    } else if (selectedIndex === correctIndex) {

        score++;

        feedback.textContent = "✓ Correct! Great job!";
        feedback.className = "green";

    } else {

        wrongAnswers++;

        feedback.textContent =
            "✕ Incorrect! Answer: " +
            current.options[correctIndex].text;

        feedback.className = "red";
    }

    $("live-score").textContent = score;

    updateProgress(currentIndex + 1);

    $("next-btn").disabled = false;
}

// ==========================================
// NEXT QUESTION
// ==========================================

function nextQuestion() {
    if (!answered || currentScreen !== "quiz-screen") return;

    currentIndex++;

    if (currentIndex < TOTAL_QUESTIONS) {
        displayQuestion();
    } else {
        showResults();
    }
}

// ==========================================
// RESULTS AND PERFORMANCE
// ==========================================

function showResults() {
    clearInterval(timerInterval);

    const accuracy = Math.round(
        score / TOTAL_QUESTIONS * 100
    );

    $("final-score").textContent =
        score + "/" + TOTAL_QUESTIONS;

    $("accuracy").textContent = accuracy + "%";

    $("correct-count").textContent = score;

    $("wrong-count").textContent = wrongAnswers;

    $("timeout-count").textContent = timedOut;

    $("score-ring").style.background =
        `conic-gradient(
            #a855f7 0%,
            #3b82f6 ${accuracy}%,
            #24263b ${accuracy}%,
            #24263b 100%
        )`;

    let message;
    let icon;

    if (score === 10) {
        message = "Perfect score! You are a QuizNova champion!";
        icon = "🏆";
    } else if (score >= 8) {
        message = "Outstanding performance! Your knowledge is impressive.";
        icon = "🌟";
    } else if (score >= 6) {
        message = "Great job! Keep challenging yourself.";
        icon = "🚀";
    } else if (score >= 4) {
        message = "Good effort! A little more practice will make a difference.";
        icon = "💡";
    } else {
        message = "Every attempt is a chance to learn. Try again!";
        icon = "📚";
    }

    $("performance-feedback").textContent = message;
    $("result-icon").textContent = icon;

    if (score > highScore) {

        highScore = score;

        const saved = saveHighScore();

        $("record-message").textContent = saved
            ? "🎉 New personal best! High score saved."
            : "🎉 New personal best! Browser storage unavailable.";

    } else if (score === highScore && score > 0) {

        $("record-message").textContent =
            "⭐ You matched your personal best!";

    } else {

        $("record-message").textContent =
            "🏆 Personal best: " + highScore + "/10";
    }

    $("high-score").textContent = highScore;

    showScreen("result-screen");
}

// ==========================================
// BUTTON EVENT LISTENERS
// ==========================================

$("start-btn").addEventListener("click", startQuiz);

$("next-btn").addEventListener("click", nextQuestion);

$("restart-btn").addEventListener("click", startQuiz);

$("back-home-btn").addEventListener("click", goHome);

$("quit-btn").addEventListener("click", goHome);

$("home-btn").addEventListener("click", goHome);

// ==========================================
// KEYBOARD SUPPORT
// Press A, B, C or D to select an answer.
// ==========================================

document.addEventListener("keydown", event => {

    if (currentScreen !== "quiz-screen") return;

    if (event.ctrlKey || event.altKey || event.metaKey) return;

    const keys = ["a", "b", "c", "d"];

    const index = keys.indexOf(event.key.toLowerCase());

    if (index !== -1 && !answered) {
        event.preventDefault();
        selectAnswer(index);
    }
});
