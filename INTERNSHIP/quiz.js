// =====================================================
// QUIZ SYSTEM - BACKEND CONNECTED
// =====================================================

// --- Application State ---
let currentQuestionIndex = 0;
let score = 0;
let questions = [];
let isAnswered = false;

// --- DOM Elements ---
const startScreen = document.getElementById('start-screen');
const quizContainer = document.getElementById('quiz-container');
const resultScreen = document.getElementById('result-screen');
const loaderContainer = document.getElementById('loader-container');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQNum = document.getElementById('current-q-num');
const progressBar = document.getElementById('progress-bar');
const scoreTracker = document.getElementById('score-tracker');
const themeToggle = document.getElementById('theme-toggle');

// Backend URLs
const PROGRESS_API = "http://localhost:8080/api/progress/quiz";
const params = new URLSearchParams(window.location.search);
const COURSE_ID =
    params.get("courseId") ||
    localStorage.getItem("selectedCourseId");

if (!COURSE_ID) {
    alert("Course not found");
    window.location.href = "landing.html";
}

const QUIZ_API = `http://localhost:8080/api/quiz/${COURSE_ID}`;

// =====================================================
// THEME LOGIC
// =====================================================
function initTheme() {
    if (localStorage.getItem('color-theme') === 'dark' || 
        (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
}

themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('color-theme', 
        document.documentElement.classList.contains('dark') ? 'dark' : 'light'
    );
});

// =====================================================
// FETCH QUESTIONS FROM BACKEND
// =====================================================
async function fetchQuestions() {
    try {
        const response = await fetch(QUIZ_API);
        if (!response.ok) throw new Error("Failed to load questions");

        const data = await response.json();

        // Convert backend format → frontend format
        return data.map(q => ({
            id: q.id,
            question: q.question,
            options: [q.option1, q.option2, q.option3, q.option4],
            correct: q.correctIndex     // backend must send correctIndex (0,1,2,3)
        }));
    } catch (err) {
        console.error("Quiz fetch error:", err);
        alert("Unable to load quiz questions from server.");
        return [];
    }
}

// =====================================================
// START QUIZ
// =====================================================
async function startQuiz() {
    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    loaderContainer.classList.remove('hidden');

    questions = await fetchQuestions();

    if (questions.length === 0) {
        alert("No questions available!");
        loaderContainer.classList.add('hidden');
        startScreen.classList.remove('hidden');
        return;
    }

    currentQuestionIndex = 0;
    score = 0;

    loaderContainer.classList.add('hidden');
    quizContainer.classList.remove('hidden');

    renderQuestion();
    updateStats();
}

// =====================================================
// RENDER QUESTION
// =====================================================
function renderQuestion() {
    const q = questions[currentQuestionIndex];
    isAnswered = false;

    questionText.textContent = `${currentQuestionIndex + 1}. ${q.question}`;
    optionsContainer.innerHTML = '';

    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = `
            w-full text-left p-4 rounded-xl border-2 border-gray-200 dark:border-slate-700 
            hover:border-tech-500 dark:hover:border-tech-500 hover:bg-tech-50 
            dark:hover:bg-slate-700/50 transition-all duration-200 group flex items-center justify-between
        `;

        const textSpan = document.createElement('span');
        textSpan.textContent = option;
        textSpan.className = "font-medium text-gray-700 dark:text-gray-200";

        const indicator = document.createElement('div');
        indicator.className = `
            w-5 h-5 rounded-full border-2 border-gray-300 dark:border-gray-500 
            group-hover:border-tech-500 flex items-center justify-center
        `;
        indicator.innerHTML = `<div class="w-2.5 h-2.5 rounded-full bg-tech-500 opacity-0"></div>`;

        btn.appendChild(textSpan);
        btn.appendChild(indicator);
        btn.onclick = () => selectAnswer(index, btn);

        optionsContainer.appendChild(btn);
    });

    updateProgress();
}

// =====================================================
// HANDLE ANSWER
// =====================================================
function selectAnswer(selectedIndex, selectedBtn) {
    if (isAnswered) return;
    isAnswered = true;

    const q = questions[currentQuestionIndex];
    const buttons = optionsContainer.children;

    if (selectedIndex === q.correct) {
        // Correct answer
        selectedBtn.classList.add("bg-green-100", "border-green-500");
        selectedBtn.querySelector("span").classList.add("text-green-700");
        score++;
    } else {
        // Wrong answer
        selectedBtn.classList.add("bg-red-100", "border-red-500");
        selectedBtn.querySelector("span").classList.add("text-red-700");

        // highlight correct answer
        const correctBtn = buttons[q.correct];
        correctBtn.classList.add("bg-green-100", "border-green-500");
    }

    updateStats();

    setTimeout(nextQuestion, 1000);
}

// =====================================================
// NEXT QUESTION
// =====================================================
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        renderQuestion();
    } else {
        showResults();
    }
}

// =====================================================
// VISUAL UI UPDATES
// =====================================================
function updateProgress() {
    const percentage = (currentQuestionIndex / questions.length) * 100;
    progressBar.style.width = `${percentage}%`;
    currentQNum.textContent = currentQuestionIndex + 1;
}

function updateStats() {
    scoreTracker.textContent = `Score: ${score}`;
}

// =====================================================
// SEND QUIZ COMPLETION TO BACKEND (ONLY IF 100%)
// =====================================================
async function sendQuizCompletion() {
    const email = localStorage.getItem("userEmail");
    if (!email) return alert("User not logged in!");

    const QUIZ_KEY = `${email}_course_${COURSE_ID}_quizCompleted`;
    
    try {
        await fetch(PROGRESS_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email,
                courseId: Number(COURSE_ID)
            })
        });

        // SAVE USING CORRECT KEY FOR EXPLAIN1.JS
        localStorage.setItem(QUIZ_KEY, "true");

        console.log("Quiz progress saved correctly!");
    } catch (err) {
        console.error("Quiz save error:", err);
    }
}



// =====================================================
// SHOW FINAL RESULTS
// =====================================================
async function showResults() {
    quizContainer.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    const finalScoreEl = document.getElementById('final-score');
    const percentageBadge = document.getElementById('percentage-badge');
    const resultIcon = document.getElementById('result-icon-container');

    finalScoreEl.textContent = score;
    const percentage = Math.round((score / questions.length) * 100);
    percentageBadge.textContent = `${percentage}% Success Rate`;

    if (percentage === 100) {
        // FULL SCORE → update backend progress
        await sendQuizCompletion();

        resultIcon.className = "p-4 rounded-full bg-green-100 text-green-600";
        resultIcon.innerHTML = '<i class="fas fa-trophy text-4xl"></i>';
    } else {
        const email = localStorage.getItem("userEmail");
const QUIZ_KEY = `${email}_course_${COURSE_ID}_quizCompleted`;
localStorage.setItem(QUIZ_KEY, "false");


        resultIcon.className = "p-4 rounded-full bg-red-100 text-red-600";
        resultIcon.innerHTML = '<i class="fas fa-times text-4xl"></i>';

        alert("You must answer ALL questions correctly to pass.");
    }
}

// =====================================================
// RESET & NAVIGATION
// =====================================================
function resetQuiz() {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}

function goBackToCourse() {
    window.location.href = "explain1.html";
}

// Initialize Theme
initTheme();
