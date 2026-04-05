document.addEventListener('DOMContentLoaded', () => {

    // --- Theme Toggling ---
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themeIconMoon = document.getElementById('theme-icon-moon');
    const themeIconSun = document.getElementById('theme-icon-sun');
    const htmlElement = document.documentElement;

    // Function to set theme
    function setTheme(theme) {
        if (theme === 'dark') {
            htmlElement.classList.add('dark');
            themeIconMoon.classList.remove('hidden');
            themeIconSun.classList.add('hidden');
            localStorage.setItem('theme', 'dark');
        } else {
            htmlElement.classList.remove('dark');
            themeIconSun.classList.remove('hidden');
            themeIconMoon.classList.add('hidden');
            localStorage.setItem('theme', 'light');
        }
    }

    // Check local storage for saved theme
    const savedTheme = localStorage.getItem('theme');
    // Set theme based on saved preference or system preference, default to dark
    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        // Default to dark theme as requested
        setTheme('dark');
    }


    // Toggle theme on button click
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.classList.contains('dark') ? 'dark' : 'light';
        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });


    // --- Mobile Sidebar ---
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    function toggleSidebar() {
        sidebar.classList.toggle('-translate-x-full');
        sidebarOverlay.classList.toggle('hidden');
    }

    hamburgerBtn.addEventListener('click', toggleSidebar);
    sidebarOverlay.addEventListener('click', toggleSidebar);


    // --- Settings Modal ---
    const modal = document.getElementById('settings-modal');
    const modalPanel = document.getElementById('modal-panel');
    const modalOpenPasswordBtn = document.getElementById('modal-open-password');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    // Modal Tabs (only Change Password tab is supported)
    const passwordTabBtn = document.getElementById('password-tab-btn');
    const passwordTabContent = document.getElementById('password-tab-content');

    // Function to show password tab
    function showModalTab() {
        // hide others (none exist) and show password content
        if (passwordTabContent) passwordTabContent.classList.remove('hidden');
        if (passwordTabBtn) {
            passwordTabBtn.classList.add('text-primary-600', 'dark:text-primary-400', 'border-primary-500');
            passwordTabBtn.setAttribute('aria-current', 'page');
        }
    }

    // Function to open the modal
    function openModal(tab) {
        showModalTab(tab);
        modal.classList.remove('hidden');
        // Trigger transition
        setTimeout(() => {
            modalPanel.classList.remove('scale-95', 'opacity-0');
            modalPanel.classList.add('scale-100', 'opacity-100');
        }, 10); // small delay to allow transition
    }

    // Function to close the modal
    function closeModal() {
        modalPanel.classList.add('scale-95', 'opacity-0');
        modalPanel.classList.remove('scale-100', 'opacity-100');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300); // match duration-300
    }

    modalOpenPasswordBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('password');
    });
    modalCloseBtn.addEventListener('click', closeModal);
    // Close modal on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });


    // --- Form Save Confirmations (No alerts) ---
    // NOTE: profile form removed — only password form is supported here
    const passwordForm = document.getElementById('password-form');
    const passwordSaveMsg = document.getElementById('password-save-msg');

    function showSaveMessage(msgElement) {
        msgElement.classList.remove('opacity-0');
        setTimeout(() => {
            msgElement.classList.add('opacity-0');
        }, 3000); // Hide after 3 seconds
    }

    passwordForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const newPass = document.getElementById("new-password").value;
    const confirmPass = document.getElementById("confirm-password").value;

    if (newPass !== confirmPass) {
        alert("Passwords do not match!");
        return;
    }

    // Save to localStorage
    localStorage.setItem("userPassword", newPass);

    showSaveMessage(passwordSaveMsg);
});

    
    passwordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // In a real app, you'd send data to a server here
        showSaveMessage(passwordSaveMsg);
    });

});
// ===================== LOAD USER COURSES =====================
document.addEventListener("DOMContentLoaded", () => {

    const email = localStorage.getItem("userEmail");
    if (!email) return;

    const container = document.getElementById("myCourseBox");
    if (!container) return;

    loadUserCourses(email);
    updateUserProfileBox();
});

async function loadUserCourses(email) {

    const container = document.getElementById("myCourseBox");

    try {
        const res = await fetch(
            `http://localhost:8080/api/progress/courses/${encodeURIComponent(email)}`
        );

        if (!res.ok) {
            const txt = await res.text().catch(() => "");
            throw new Error(
                `Failed to load courses: ${res.status} ${res.statusText} ${txt}`
            );
        }

        let courses = await res.json();
        console.log("Backend returned →", courses);

        // ✅ BACKEND ALWAYS RETURNS A LIST
        if (!Array.isArray(courses)) {
            console.error("❌ ERROR: Expected a list but got:", courses);
            courses = [];  // fail safely
        }

        container.innerHTML = "";

        if (courses.length === 0) {
            container.innerHTML = `<p class="text-gray-300 text-lg">No courses enrolled.</p>`;
            return;
        }

        courses.forEach(c => {
    container.innerHTML += `
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-5 w-80">

            <img src="https://placehold.co/600x400/3B82F6/FFF?text=${encodeURIComponent(c.courseName)}"
                 class="w-full h-44 object-cover rounded-lg mb-4">

            <h3 class="text-xl font-bold mb-2">${c.courseName}</h3>

            <p class="text-gray-400 mb-2">
                Progress: <span class="text-blue-400">${c.progress}%</span>
            </p>

            <div class="w-full bg-gray-300 dark:bg-gray-700 h-2 rounded-full mb-3">
                <div class="bg-blue-500 h-2 rounded-full" style="width:${c.progress}%"></div>
            </div>

            <button onclick="openCourse(${c.courseId})"
                class="w-full bg-blue-600 text-white py-2 rounded-lg mb-2">
                ${c.progress === 100 ? "Review Course" : "Continue Learning"}
            </button>

            ${c.progress === 100 ? `
            <button onclick="openCertificate()" 
                class="w-full bg-green-600 text-white py-2 rounded-lg">
                View Certificate 🎓
            </button>` : ""}
        </div>
    `;
});
    
    } catch (err) {
        console.error("Error loading courses:", err);
        container.innerHTML = `<p class="text-red-400">Failed to load courses.</p>`;
    }
}


async function openCourse(courseId) {

    // FORCE COURSE ID 1 (Fix at Source)
    courseId = 1;
    localStorage.setItem("selectedCourseId", courseId);

    const email = localStorage.getItem("userEmail");
    if (!email) {
        alert("Please log in again.");
        window.location.href = "landing.html";
        return;
    }

    try {
        // Check enrollment from backend
        const res = await fetch(
            `http://localhost:8080/api/progress?email=${email}&courseId=${courseId}`
        );

        // If 404, it might just mean no progress yet, but user is enrolled (since they saw it in the list)
        if (res.status === 404) {
             window.location.href = `explain1.html?courseId=${courseId}`;
             return;
        }

        if (!res.ok) throw new Error(`Backend error: ${res.status}`);

        const progress = await res.json();

        // If backend returns null-like entry, user is NOT enrolled
        if (!progress || progress.email === null) {
            window.location.href = `courses01.html?courseId=${courseId}`;
            return;
        }

        // If user IS enrolled → open course content page
        window.location.href = `explain1.html?courseId=${courseId}`;

    } catch (err) {
        console.error("Error checking enrollment:", err);
        alert("Unable to check enrollment. Please try again.");
    }
}

function openCertificate(){ window.location.href = "certificate.html"; }

// ===================== UPDATE PROFILE BOX =====================
function updateUserProfileBox() {

    const savedName = localStorage.getItem("studentName");
    const savedEmail = localStorage.getItem("userEmail");

    const nameDisplay = document.getElementById("mycourse-username");
    const emailDisplay = document.getElementById("mycourse-email");

    if (nameDisplay) nameDisplay.textContent = savedName || "Student";
    if (emailDisplay) emailDisplay.textContent = savedEmail || "";
}
