/* ==========================================================
   MENTOR SECURITY — ONLY APPROVED MENTORS
========================================================== */

const role = localStorage.getItem("role");
if (role !== "mentor") {
    alert("Mentor access only");
    window.location.href = "landing.html";
}

document.getElementById("mentor-name-display").textContent =
  localStorage.getItem("userName");


/* ==========================================================
   NAVIGATION
========================================================== */
document.querySelectorAll(".sidebar nav a").forEach(a => {
    a.onclick = () => {
        document.querySelectorAll(".sidebar nav a").forEach(x => x.classList.remove("active"));
        a.classList.add("active");

        document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
        document.getElementById("page-" + a.dataset.page).classList.remove("hidden");
    };
});

/* ==========================================================
   THEME HANDLER (CORRECT & STABLE)
========================================================== */
const htmlElement = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");

const setTheme = (theme) => {
    if (theme === "dark") {
        htmlElement.classList.add("dark");
    } else {
        htmlElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
};

// Apply saved theme on load
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (savedTheme) {
    setTheme(savedTheme);
} else if (systemPrefersDark) {
    setTheme("dark");
} else {
    setTheme("light");
}

// Toggle on click
themeToggleBtn.addEventListener("click", () => {
    const isDark = htmlElement.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
});



/* ==========================================================
   LOGOUT
========================================================== */
document.getElementById("logout").onclick = () => {
    localStorage.clear();
    window.location.href = "landing.html";
};


/* ==========================================================
   STEP LOGIC
========================================================== */
document.getElementById("next-step").onclick = () => {

    const photo = document.getElementById("course-photo").files[0];
    const introVideo = document.getElementById("course-intro-video").files[0];

    if (!photo) {
        alert("Please select a course image");
        return;
    }

    if (!introVideo) {
        alert("Please select an introduction video");
        return;
    }

    // Soft validation: video duration 30–60 sec
    const videoElement = document.createElement("video");
    videoElement.preload = "metadata";

    videoElement.onloadedmetadata = () => {
        const duration = videoElement.duration;
        URL.revokeObjectURL(videoElement.src);

        if (duration < 30 || duration > 60) {
            alert("Introduction video must be between 30 and 60 seconds");
            return;
        }

        // Move to Step 2 ONLY if valid
        document.getElementById("course-step-1").classList.add("hidden");
        document.getElementById("course-step-2").classList.remove("hidden");
    };

    videoElement.src = URL.createObjectURL(introVideo);
};

/* ==========================================================
   BACK TO STEP 1
========================================================== */
document.getElementById("back-step").onclick = () => {
    document.getElementById("course-step-2").classList.add("hidden");
    document.getElementById("course-step-1").classList.remove("hidden");
};
/* ==========================================================
   VIDEO UPLOAD (MAX 10)
========================================================== */
let videoCount = 0;
const maxVideos = 10;

document.getElementById("add-video").onclick = () => {
    if (videoCount >= maxVideos) {
        alert("Maximum 10 videos allowed");
        return;
    }

    videoCount++;

    const input = document.createElement("input");
    input.type = "file";
    input.accept = "video/*";
    input.style.marginTop = "10px";

    document.getElementById("video-upload-area").appendChild(input);
};
/* ==========================================================
   NOTES UPLOAD (MIN 1)
========================================================== */
let notesCount = 0;

document.getElementById("add-notes").onclick = () => {
    notesCount++;
            const input = document.createElement("input");
            input.type = "file";
            input.accept = ".pdf,image/*";
            input.style.marginTop = "10px";


    document.getElementById("notes-upload-area").appendChild(input);
};


/* ==========================================================
   QUIZ & FINAL TOGGLE + ADD
========================================================== */

const quizArea = document.getElementById("quiz-area");
const finalArea = document.getElementById("final-area");

document.getElementById("add-quiz").onclick = () => {
    quizArea.classList.toggle("hidden");
    if (!quizArea.classList.contains("hidden")) {
        addQuestion("quiz-area");
    }
};

document.getElementById("add-final").onclick = () => {
    finalArea.classList.toggle("hidden");
    if (!finalArea.classList.contains("hidden")) {
        addQuestion("final-area");
    }
};

function addQuestion(containerId) {
    const container = document.getElementById(containerId);
    const card = document.createElement("div");
    card.className = "glass";
    card.style.marginTop = "10px";

    card.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center;">
        <strong>Question</strong>
        <button class="btn danger btn-delete">✖</button>
    </div>

    <label>Question</label>
    <input type="text" class="q-question">

    <label>Option A</label>
    <input type="text" class="q-a">

    <label>Option B</label>
    <input type="text" class="q-b">

    <label>Option C</label>
    <input type="text" class="q-c">

    <label>Option D</label>
    <input type="text" class="q-d">

    <label>Correct Answer (A/B/C/D)</label>
    <input type="text" class="q-ans">
`;
    card.querySelector(".btn-delete").onclick = () => {
        container.removeChild(card);
    }
    container.appendChild(card);
}
/* ==========================================================
   COURSE VALIDATION CHECK (FINAL & CORRECT)
========================================================== */
function validateCourseReady() {

    // ---------- STEP 1 ----------
    const name = document.getElementById("course-name").value.trim();
    const photoInput = document.getElementById("course-photo");
    const introVideoInput = document.getElementById("course-intro-video");
    const overview = document.getElementById("course-overview").value.trim();
    const learn = document.getElementById("course-learn").value.trim();

    const step1Valid =
        name &&
        photoInput.files.length === 1 &&
        introVideoInput.files.length === 1 &&
        overview &&
        learn;

    // ---------- STEP 2 FILES ----------
    const videoFiles = Array.from(
        document.querySelectorAll("#video-upload-area input[type='file']")
    ).filter(i => i.files.length === 1);

    const noteFiles = Array.from(
        document.querySelectorAll("#notes-upload-area input[type='file']")
    ).filter(i => i.files.length === 1);

    // ---------- QUIZ VALIDATION ----------
    const quizValid = Array.from(
        document.querySelectorAll("#quiz-area .glass")
    ).some(card => {
        return (
            card.querySelector(".q-question")?.value.trim() &&
            card.querySelector(".q-a")?.value.trim() &&
            card.querySelector(".q-b")?.value.trim() &&
            card.querySelector(".q-c")?.value.trim() &&
            card.querySelector(".q-d")?.value.trim() &&
            /^[ABCD]$/i.test(card.querySelector(".q-ans")?.value.trim())
        );
    });

    // ---------- FINAL ASSESSMENT VALIDATION ----------
    const finalValid = Array.from(
        document.querySelectorAll("#final-area .glass")
    ).some(card => {
        return (
            card.querySelector(".q-question")?.value.trim() &&
            card.querySelector(".q-a")?.value.trim() &&
            card.querySelector(".q-b")?.value.trim() &&
            card.querySelector(".q-c")?.value.trim() &&
            card.querySelector(".q-d")?.value.trim() &&
            /^[ABCD]$/i.test(card.querySelector(".q-ans")?.value.trim())
        );
    });

    // ---------- FINAL DECISION ----------
    const isValid =
        step1Valid &&
        videoFiles.length >= 1 &&
        noteFiles.length >= 1 &&
        quizValid &&
        finalValid;

    document.getElementById("submit-course").disabled = !isValid;
}

/* ==========================================================
   SUBMIT COURSE — FORM DATA (BACKEND READY)
========================================================== */
document.getElementById("submit-course").onclick = async () => {

    const formData = new FormData();

    // ---------- STEP 1 DATA ----------
    formData.append("name", document.getElementById("course-name").value);
    formData.append("overview", document.getElementById("course-overview").value);
    formData.append("learnPoints", document.getElementById("course-learn").value);
    formData.append("mentorEmail", localStorage.getItem("userEmail"));
    formData.append("mentorName", localStorage.getItem("userName"));
   formData.append("status", "PENDING");

    // Files
    formData.append(
        "coursePhoto",
        document.getElementById("course-photo").files[0]
    );
    formData.append(
        "introVideo",
        document.getElementById("course-intro-video").files[0]
    );

    // ---------- COURSE VIDEOS ----------
    document
        .querySelectorAll("#video-upload-area input[type='file']")
        .forEach((input, index) => {
            if (input.files.length === 1) {
                formData.append("courseVideos", input.files[0]);
            }
        });

    // ---------- NOTES ----------
    document
        .querySelectorAll("#notes-upload-area input[type='file']")
        .forEach((input, index) => {
            if (input.files.length === 1) {
                formData.append("courseNotes", input.files[0]);
            }
        });

    // ---------- QUIZ ----------
    const quiz = [];
    document.querySelectorAll("#quiz-area .glass").forEach(card => {
        quiz.push({
            question: card.querySelector(".q-question").value,
            options: [
                card.querySelector(".q-a").value,
                card.querySelector(".q-b").value,
                card.querySelector(".q-c").value,
                card.querySelector(".q-d").value
            ],
            answer: card.querySelector(".q-ans").value.toUpperCase()
        });
    });

    // ---------- FINAL ASSESSMENT ----------
    const finalAssessment = [];
    document.querySelectorAll("#final-area .glass").forEach(card => {
        finalAssessment.push({
            question: card.querySelector(".q-question").value,
            options: [
                card.querySelector(".q-a").value,
                card.querySelector(".q-b").value,
                card.querySelector(".q-c").value,
                card.querySelector(".q-d").value
            ],
            answer: card.querySelector(".q-ans").value.toUpperCase()
        });
    });

    formData.append("quiz", JSON.stringify(quiz));
    formData.append("finalAssessment", JSON.stringify(finalAssessment));

    // ---------- SEND ----------
    const res = await fetch("http://localhost:8080/api/mentor/course/submit", {
        method: "POST",
        body: formData
    });

    if (res.ok) {
        alert("Course submitted successfully for admin approval!");
        location.reload();
    } else {
        alert("Failed to submit course");
    }
};

/* ==========================================================
   UPDATE PASSWORD
========================================================== */
document.getElementById("save-password").onclick = async () => {

    const newPassword = document.getElementById("mentor-password").value;

    if (newPassword.trim() === "") {
        alert("Password cannot be empty.");
        return;
    }

    await fetch("http://localhost:8080/api/mentor/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: localStorage.getItem("userEmail"),
            newPassword
        })
    });

    alert("Password updated successfully!");
};
document.addEventListener("input", validateCourseReady);
document.addEventListener("change", validateCourseReady);
