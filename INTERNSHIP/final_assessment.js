// ==========================================================
// FINAL ASSESSMENT (20 Questions, Pass = 15/20)
// ==========================================================

let time = 15 * 60;
let score = 0;
let index = 0;
let timer;
let questions = [];

const examArea = document.getElementById("exam-area");
const instructionBox = document.getElementById("instruction-box");
const quizBox = document.getElementById("quiz-box");
const timerText = document.getElementById("timer");

const COURSE_ID = localStorage.getItem("selectedCourseId");

if (!COURSE_ID) {
    alert("No course selected");
    window.location.href = "landing.html";
}

// ================= FETCH QUESTIONS FROM BACKEND =================
async function loadQuestionsFromBackend() {
    try {
        const res = await fetch(`http://localhost:8080/api/final-assessment/${COURSE_ID}`)

        if (!res.ok) throw new Error("Failed to fetch assessment questions");

        const data = await res.json();

        // Limit to EXACTLY 20 questions
        const limited = data.slice(0, 20);

        // Convert backend → frontend format
        questions = limited.map(q => ({
            q: q.question,
            a: q[`option${q.correctIndex + 1}`],
            o: [q.option1, q.option2, q.option3, q.option4]
        }));

        console.log("Loaded questions:", questions);

    } catch (err) {
        console.error("Assessment API Error:", err);
        alert("Could not load final assessment questions.");
    }
}

// ================= START EXAM BUTTON =================
document.getElementById("start-btn").onclick = async () => {
    await loadQuestionsFromBackend();

    if (questions.length === 0) {
        alert("No questions available in backend.");
        return;
    }

    instructionBox.classList.add("hidden");
    examArea.classList.remove("hidden");

    loadQuestion();
    startTimer();
};

// COUNTDOWN TIMER
function startTimer() {
    timer = setInterval(() => {
        let m = Math.floor(time / 60),
            s = time % 60;

        timerText.innerText = `${m}:${s < 10 ? "0" + s : s}`;

        if (time <= 0) finishAssessment();
        time--;
    }, 1000);
}

// THEME SWITCH
document.getElementById("theme-toggle").onclick = () => {
    document.body.classList.toggle("dark");
};

// ================= LOAD QUESTION =================
function loadQuestion() {
    if (!questions[index]) {
        finishAssessment();
        return;
    }

    let q = questions[index];

    quizBox.innerHTML =
        `<h2>${index + 1}. ${q.q}</h2>` +
        q.o
            .map(
                opt =>
                    `<div class='option' onclick='answer("${opt}")'>${opt}</div>`
            )
            .join("");
}

// ================= CHECK ANSWER =================
function answer(opt) {
    if (opt === questions[index].a) score++;

    index++;

    if (index < questions.length) loadQuestion();
    else finishAssessment();
}

// ================= SUBMIT RESULT =================
function finishAssessment() {
    clearInterval(timer);
    examArea.classList.add("hidden");
    document.getElementById("result-box").classList.remove("hidden");

    document.getElementById("score").innerText = `Score: ${score}/${questions.length}`;

    const email = localStorage.getItem("userEmail");
    const FINAL_KEY = `${email}_course_${COURSE_ID}_assessmentCompleted`;
    const totalVideos = Number(localStorage.getItem("totalVideos")) || 0;

    // Send score to backend
    fetch("http://localhost:8080/api/final-assessment/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: email,
            courseId: COURSE_ID,
            score: score,
            totalQuestions: questions.length,
            totalVideos: totalVideos
        })
    })
        .then(res => res.json())
        .then(data => console.log("Saved Final assessment:", data));

    // ===========================
    // PASS CONDITION = 15/20
    // ===========================
    if (score >= 15) {

        // Mark as completed for explain1.js
        localStorage.setItem(FINAL_KEY, "true");

        // Show certificate button
        document.getElementById("certificate-btn").classList.remove("hidden");
        document.getElementById("certificate-btn").onclick = () =>
            location.href = "certificate.html";

        alert("🎉 Congratulations! You passed the Final Assessment!");

    } else {

        // Not passed
        localStorage.setItem(FINAL_KEY, "false");

        alert("❌ You must score at least 15/20 to pass.");
    }
}
