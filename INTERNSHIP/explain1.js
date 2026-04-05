// ==========================================================
// EXPLAIN1.JS - CLEANED & USER-SAFE VERSION
// ==========================================================

// --- Helper: get logged in email ---
function getUserEmail() {
    return localStorage.getItem("userEmail") || localStorage.getItem("currentUser") || null;
}

// --- Basic course/user setup ---
// ==========================================================
// 🎯 COURSE ID (single source of truth)
// ==========================================================
const COURSE_ID = Number(localStorage.getItem("selectedCourseId"));

if (!COURSE_ID) {
    alert("Course not selected");
    window.location.href = "courses01.html";
}

const email = getUserEmail();

// If no logged-in user → send to landing/login (safety)
if (!email) {
    window.location.href = "landing.html";
}

// Per-user, per-course keys (IMPORTANT: fixes 50% for new users)
const completionKey = `${email}_course_${COURSE_ID}_videoProgress`;
const QUIZ_KEY      = `${email}_course_${COURSE_ID}_quizCompleted`;
const FINAL_KEY     = `${email}_course_${COURSE_ID}_assessmentCompleted`;

// --- Enrollment check (still uses your existing local enrollment flag) ---
const courseKey = `${email}_course_${COURSE_ID}`;
const courseData = JSON.parse(localStorage.getItem(courseKey) || "{}");

if (!courseData.enrolled) {
   window.location.href = "courses01.html";
}

// --- State ---
let videoPlaylist = [];
let currentVideoIndex = 0;

// --- DOM Elements ---
const appContainer       = document.getElementById("app-container");
const playlistEl         = document.getElementById("video-playlist");
const videoFrame         = document.getElementById("courseVideoFrame");
const localVideoPlayer   = document.getElementById("localVideoPlayer");
const videoTitle         = document.getElementById("video-title");
const prevBtn            = document.getElementById("prev-video-btn");
const nextBtn            = document.getElementById("next-video-btn");
const progressBar        = document.getElementById("progress-bar");
const progressText       = document.getElementById("progress-text");
const markCompleteBtn    = document.getElementById("mark-complete-btn");
const markCompleteText   = document.getElementById("mark-complete-text");
const markCompleteCheck  = document.getElementById("mark-complete-check");
const viewCertBtn        = document.getElementById("view-cert-btn");
const finalAssessmentBtn = document.getElementById("final-assessment-btn");
const navToggle          = document.getElementById("nav-toggle");
const closeNavBtn        = document.getElementById("close-nav");
const playlistNav        = document.getElementById("playlist-nav");

const API_PROGRESS_BASE = "http://localhost:8080/api/progress";
const API_VIDEOS        = "http://localhost:8080/api/videos";
function getNotesApiUrl() {
    return `http://localhost:8080/api/notes/list/1`;
}
// ==========================================================
// ==========================================================
// THEME LOGIC
// ==========================================================
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const sunIcon  = document.getElementById("sun-icon");
const moonIcon = document.getElementById("moon-icon");

function initTheme() {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const useDark = savedTheme === "dark" || (!savedTheme && prefersDark);

    if (useDark) {
        document.documentElement.classList.add("dark");
        moonIcon.classList.add("hidden");
        sunIcon.classList.remove("hidden");
    } else {
        document.documentElement.classList.remove("dark");
        moonIcon.classList.remove("hidden");
        sunIcon.classList.add("hidden");
    }
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
        document.documentElement.classList.toggle("dark");
        const isDark = document.documentElement.classList.contains("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        moonIcon.classList.toggle("hidden");
        sunIcon.classList.toggle("hidden");
    });
}

// ==========================================================
// PROFILE DROPDOWN & LOGOUT
// ==========================================================
const profileBtn      = document.getElementById("profile-btn");
const profileDropdown = document.getElementById("profile-dropdown");
const logoutBtn       = document.getElementById("logout-btn");

if (profileBtn) {
    profileBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isHidden = profileDropdown.classList.contains("hidden");
        if (isHidden) {
            profileDropdown.classList.remove("hidden");
            setTimeout(() => {
                profileDropdown.classList.remove("opacity-0", "scale-95");
            }, 10);
        } else {
            closeProfile();
        }
    });
}

function closeProfile() {
    if (profileDropdown && !profileDropdown.classList.contains("hidden")) {
        profileDropdown.classList.add("opacity-0", "scale-95");
        setTimeout(() => {
            profileDropdown.classList.add("hidden");
        }, 200);
    }
}

window.addEventListener("click", () => closeProfile());

if (logoutBtn) {
   logoutBtn.addEventListener("click", (e) => {
    e.preventDefault();

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("currentUser");

    window.location.href = "landing.html";
});

}

// ==========================================================
// BACKEND: PROGRESS & VIDEOS
// ==========================================================

// Fetch videos for this course
// ==========================================================
// 🎥 LOAD COURSE VIDEOS FROM BACKEND (CLEAN VERSION)
// ==========================================================
async function loadVideosFromBackend() {
    try {
        const res = await fetch(`http://localhost:8080/api/videos/${COURSE_ID}`);

        // Handle 404 (No videos found) gracefully
        if (res.status === 404) {
            console.warn("No videos found for this course (404).");
            videoPlaylist = [];
            renderPlaylist();
            
            // Update UI to show "No videos" instead of error
            if (videoFrame) videoFrame.classList.add("hidden");
            if (localVideoPlayer) localVideoPlayer.classList.add("hidden");
            const container = document.querySelector(".aspect-video");
            if (container) {
                container.innerHTML = `<div class="w-full h-full flex flex-col items-center justify-center bg-gray-900 text-gray-400"><p class="font-bold mb-2">No Videos Available</p><p class="text-sm">This course has no video content yet.</p></div>`;
            }
            return;
        }

        if (!res.ok) {
            throw new Error("Video API failed");
        }

        const videos = await res.json();

        // No videos in DB (safe fallback)
        if (!Array.isArray(videos) || videos.length === 0) {
            console.warn("No videos found for this course");
            videoPlaylist = [];
            renderPlaylist();
            return;
        }

        // 🔥 DATABASE → FRONTEND MAPPING
        videoPlaylist = videos.map(v => ({
    id: v.videoPath,
    url: `http://localhost:8080/uploads/videos/${v.videoPath}`,
            title: v.title || "Untitled Video",
            duration: v.duration || "00:00"
        }));

        renderPlaylist();
        loadVideo(0);

    } catch (err) {
        console.error("Video load failed:", err);
        
        // Fallback UI: Show error in player instead of annoying alert
        if (videoFrame) videoFrame.classList.add("hidden");
        if (localVideoPlayer) localVideoPlayer.classList.add("hidden");
        
        const container = document.querySelector(".aspect-video");
        if (container) {
            container.innerHTML = `<div class="w-full h-full flex flex-col items-center justify-center bg-gray-900 text-gray-400"><p class="text-red-500 font-bold mb-2">Server Error (500)</p><p class="text-sm">Could not load videos for Course ID ${COURSE_ID}</p></div>`;
        }
    }
}

// Save video completion to backend
async function postVideoProgress(videoId) {
    if (!email) return;

    try {
        const res = await fetch(`${API_PROGRESS_BASE}/video`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: email,
                courseId: parseInt(COURSE_ID), // Ensure int for backend
                videoId: videoId,
                totalVideos: videoPlaylist.length
            })
        });

        if (!res.ok) throw new Error("Failed to save video progress");

        const json = await res.json();
        applyBackendProgress(json);  // sync local with backend flags

    } catch (err) {
        console.error("postVideoProgress error:", err);
    }
}

// Fetch combined progress
async function fetchCombinedProgress() {
    if (!email) return;

    try {
        const res = await fetch(
            `${API_PROGRESS_BASE}?email=${encodeURIComponent(email)}&courseId=${COURSE_ID}`
        );

        // Handle 404 (New Enrollment) gracefully
        if (res.status === 404) {
            console.log("No progress found (New Enrollment). Starting fresh.");
            return;
        }

        if (!res.ok) {
            console.error(`Progress API Error: ${res.status} - Check backend logs`);
            return;
        }

        const text = await res.text();

        // 🔥 IMPORTANT: backend may return empty
        if (!text || text.trim() === "") {
            console.warn("No progress data (new user)");
            return;
        }

        const cp = JSON.parse(text);
        applyBackendProgress(cp);

    } catch (err) {
        console.error("Progress fetch skipped safely:", err);
    }
}


// Apply backend progress to local state / localStorage
function applyBackendProgress(cp) {
    if (!cp) return;

    // Sync quiz / final flags to per-user keys
    if (cp.quizCompleted) {
        localStorage.setItem(QUIZ_KEY, "true");
    }
    if (cp.finalAssessmentCompleted) {
        localStorage.setItem(FINAL_KEY, "true");
    }

    // Sync watched videos
    if (Array.isArray(cp.watchedVideos)) {
        const status = {};
        cp.watchedVideos.forEach(id => {
            status[id] = true;
        });
        localStorage.setItem(completionKey, JSON.stringify(status));
    }

    // Recalculate percentage AFTER we update local caches
    calculatePercentage(false);
}

// ==========================================================
// VIDEO PLAYER & PLAYLIST
// ==========================================================
function loadVideo(index) {
    if (!videoPlaylist.length) return;

    // safety clamp
    if (index < 0) index = 0;
    if (index >= videoPlaylist.length) index = videoPlaylist.length - 1;

    currentVideoIndex = index;
    const video = videoPlaylist[index];
    if (!video) return;

    // If direct MP4 / HTTP URL → use <video>, else treat as YouTube ID
if (
    video.url.endsWith(".mp4") ||
    video.url.startsWith("blob:")
) {


        videoFrame.classList.add("hidden");
        localVideoPlayer.classList.remove("hidden");

        localVideoPlayer.src = video.url
        localVideoPlayer.load();

        localVideoPlayer.onended = function () {
            markCurrentVideoComplete();
        };
    } else {
        // Fallback: YouTube embed
        localVideoPlayer.classList.add("hidden");
        videoFrame.classList.remove("hidden");
        localVideoPlayer.pause();

        videoFrame.src = `https://www.youtube.com/embed/${video.id}`;
    }

    videoTitle.textContent = video.title;

    renderPlaylist();
    updateControls();
    checkCompletionStatus(video.id);

    // Close mobile nav on small screens
    if (window.innerWidth < 1024) {
        playlistNav.classList.add("-translate-x-[110%]");
        navToggle.classList.remove("nav-open");
    }
}

function renderPlaylist() {
    playlistEl.innerHTML = "";
    const status = getProgress();

    videoPlaylist.forEach((video, index) => {
        const isActive = index === currentVideoIndex;
        const isDone   = !!status[video.id];

        const li = document.createElement("li");
        li.className =
            "group relative p-3 rounded-xl cursor-pointer transition-all duration-200 " +
            (isActive
                ? "bg-blue-600/10 border border-blue-600/20"
                : "hover:bg-white/10 dark:hover:bg-white/5 border border-transparent");

        li.innerHTML = `
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-3 overflow-hidden" onclick="loadVideo(${index})">
                    <div class="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        isDone
                            ? "bg-green-500 text-white"
                            : isActive
                                ? "bg-blue-600 text-white"
                                : "bg-slate-200 dark:bg-slate-700 text-slate-500"
                    }">
                        ${
                            isDone
                                ? `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                       <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                   </svg>`
                                : isActive
                                    ? `<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                           <path d="M8 5v14l11-7z"></path>
                                       </svg>`
                                    : `<span class="text-xs font-bold">${index + 1}</span>`
                        }
                    </div>
                    <div class="flex-1 min-w-0">
                        <p class="text-sm font-medium truncate ${
                            isActive ? "text-blue-600 dark:text-blue-400" : ""
                        }">${video.title}</p>
                        <p class="text-xs text-slate-500">${video.duration}</p>
                    </div>
                </div>
            </div>
        `;

        playlistEl.appendChild(li);
    });
}

function updateControls() {
    prevBtn.disabled = currentVideoIndex === 0;
    nextBtn.disabled = currentVideoIndex === videoPlaylist.length - 1;
}

// ==========================================================
// PROGRESS & COMPLETION
// ==========================================================
function getProgress() {
    return JSON.parse(localStorage.getItem(completionKey) || "{}");
}

function saveProgress(status) {
    localStorage.setItem(completionKey, JSON.stringify(status));
    calculatePercentage(true);
}

function checkCompletionStatus(videoId) {
    const status = getProgress();
    const isComplete = !!status[videoId];

    markCompleteBtn.disabled = isComplete;

    if (isComplete) {
        markCompleteText.textContent = "Completed";
        markCompleteBtn.classList.add("opacity-75");
        markCompleteCheck.classList.remove("hidden");
    } else {
        markCompleteText.textContent = "Mark as Complete";
        markCompleteBtn.classList.remove("opacity-75");
        markCompleteCheck.classList.add("hidden");
    }
}

// Called by button click OR video end
async function markCurrentVideoComplete() {
    if (!videoPlaylist.length) return;

    const video = videoPlaylist[currentVideoIndex];
    const status = getProgress();

    if (status[video.id]) return; // already done

    // 1. Local mark
    status[video.id] = true;
    saveProgress(status);
    checkCompletionStatus(video.id);
    renderPlaylist();

    // 2. Sync backend
    try {
        await postVideoProgress(video.id);
    } catch (err) {
        console.warn("Could not sync video progress to backend", err);
    }

    // 3. UI feedback
    markCompleteText.textContent = "Saved!";
    setTimeout(() => checkCompletionStatus(video.id), 800);
}

if (markCompleteBtn) {
    markCompleteBtn.addEventListener("click", () => {
        markCurrentVideoComplete();
    });
}

// 50 / 25 / 25 progress logic
function calculatePercentage(isUserAction = false) {
    const status = getProgress();
    const completedVideosCount = videoPlaylist.filter(v => status[v.id]).length;
    const totalVideos = videoPlaylist.length;

    const allVideosCompleted = totalVideos > 0 && completedVideosCount === totalVideos;

    // 1. Videos = 50%
    let percent = 0;
    if (totalVideos > 0) {
        percent += (completedVideosCount / totalVideos) * 50;
    }

    // 2. Quiz = 25% (per-user key)
    const quizDone = localStorage.getItem(QUIZ_KEY) === "true";
    if (quizDone) percent += 25;

    // 3. Final assessment = 25% (per-user key)
    const assessmentDone = localStorage.getItem(FINAL_KEY) === "true";
    if (assessmentDone) percent += 25;

    percent = Math.round(Math.min(percent, 100));

    // UI update
    progressText.textContent = `${percent}%`;
    progressBar.style.width = `${percent}%`;

    // Final Assessment button visible only after all videos are done
    if (allVideosCompleted) {
        finalAssessmentBtn.classList.remove("hidden");
    } else {
        finalAssessmentBtn.classList.add("hidden");
    }

    // Certificate ONLY at 100%
    if (percent === 100) {
        const today = new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
        });
        localStorage.setItem("completionDate", today);

        const studentName = localStorage.getItem("studentName");
        if (studentName) {
            localStorage.setItem("certStudentName", studentName);
        }

        viewCertBtn.classList.remove("hidden");
    } else {
        viewCertBtn.classList.add("hidden");
    }

    return percent;
}

// ==========================================================
// NAVIGATION BUTTONS
// ==========================================================
prevBtn.addEventListener("click", () => {
    if (currentVideoIndex > 0) {
        loadVideo(currentVideoIndex - 1);
    }
});

nextBtn.addEventListener("click", () => {
    if (currentVideoIndex < videoPlaylist.length - 1) {
        loadVideo(currentVideoIndex + 1);
    }
});

// ==========================================================
// MOBILE NAV
// ==========================================================
navToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    playlistNav.classList.toggle("-translate-x-[110%]");
    navToggle.classList.toggle("nav-open");
});

closeNavBtn.addEventListener("click", () => {
    playlistNav.classList.add("-translate-x-[110%]");
    navToggle.classList.remove("nav-open");
});

document.addEventListener("click", (e) => {
    const isNavOpen = !playlistNav.classList.contains("-translate-x-[110%]");
    if (isNavOpen && !playlistNav.contains(e.target) && !navToggle.contains(e.target)) {
        playlistNav.classList.add("-translate-x-[110%]");
        navToggle.classList.remove("nav-open");
    }
});

// ==========================================================
// PDF MODAL / NOTES
// ==========================================================
function openPDFModal() {
    const modal = document.getElementById("pdfModal");
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    loadPdfList();
}

function closePDFModal() {
    const modal = document.getElementById("pdfModal");
    modal.classList.add("hidden");
    document.body.style.overflow = "auto";
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closePDFModal();
    }
});

async function loadPdfList() {
    console.log("Fetching notes from:", getNotesApiUrl());
    const listContainer = document.getElementById("pdfList");
    listContainer.innerHTML = "<p class='text-sm text-gray-400'>Loading...</p>";

    try {
        const res = await fetch(getNotesApiUrl());
        if (!res.ok) throw new Error("Backend not responding");

        const pdfFiles = await res.json();
        listContainer.innerHTML = "";

        if (!Array.isArray(pdfFiles) || pdfFiles.length === 0) {
            listContainer.innerHTML = "<p class='text-gray-500'>No Notes Found</p>";
            return;
        }

        pdfFiles.forEach(pdf => {
            // Ensure path starts with /
            const path = pdf.startsWith("/") ? pdf : "/" + pdf;
            const fullUrl = "http://localhost:8080" + path;

            const item = document.createElement("button");
            item.className =
    "w-full text-left px-4 py-3 text-sm rounded-md " +
    "bg-slate-800 text-white hover:bg-slate-700 transition";

            // Clean filename for display
            item.textContent = pdf.split("/").pop();
            item.onclick = () => window.open(fullUrl, "_blank");
            listContainer.appendChild(item);
        });
    } catch (err) {
        console.error(err);
        listContainer.innerHTML = "<p class='text-red-500'>Failed to load notes</p>";
    }
}

// ==========================================================
// INIT
// ==========================================================
window.addEventListener("DOMContentLoaded", async () => {
    initTheme();

    // 1. Load videos
    await loadVideosFromBackend();

    // 2. Sync with backend progress
    await fetchCombinedProgress();

    // 3. Final UI update
    calculatePercentage(false);

    // =========================
    // NOTES BUTTON CONNECTION
    // =========================
    const notesBtn = document.getElementById("notes-btn");
    if (notesBtn) {
        notesBtn.addEventListener("click", openPDFModal);
    }

    appContainer.style.opacity = "1";
});
