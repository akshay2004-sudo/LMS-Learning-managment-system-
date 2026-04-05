// Cleaned full JavaScript for registration page
// This script removes Firebase email logic and relies strictly on localStorage login email.

// ==============================
// GLOBAL VARIABLES
// ==============================
let auth = null;
let db = null;
let currentUserId = null;
let currentUserEmail = null;

const COURSE_NAME = "Advanced React Development";
const COURSE_PRICE = 0.00;

// ==============================
// SHOW MESSAGE UTIL
// ==============================
function showMessage(text, type = 'success') {
    const messageBox = document.getElementById('status-message');
    messageBox.textContent = text;
    messageBox.className = `message-box ${type}`;
    messageBox.classList.remove('hidden');

    setTimeout(() => {
        messageBox.classList.add('hidden');
    }, 5000);
}

// ==============================
// THEME TOGGLE
// ==============================
window.toggleTheme = () => {
    const htmlEl = document.documentElement;
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', newTheme);
    document.getElementById('theme-icon').className = newTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    localStorage.setItem('theme', newTheme);
};

// Load initial theme
(function loadInitialTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.getElementById('theme-icon').className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
})();

// ==============================
// DROPDOWN MENU
// ==============================
window.toggleDropdown = () => {
    const dropdown = document.getElementById('user-dropdown');
    const isVisible = dropdown.classList.contains('opacity-100');

    if (isVisible) {
        dropdown.classList.remove('scale-100', 'opacity-100');
        dropdown.classList.add('scale-95', 'opacity-0');
        setTimeout(() => dropdown.classList.add('hidden'), 300);
    } else {
        dropdown.classList.remove('hidden');
        setTimeout(() => {
            dropdown.classList.remove('scale-95', 'opacity-0');
            dropdown.classList.add('scale-100', 'opacity-100');
        }, 10);
    }
};

// ==============================
// LOGOUT HANDLER
// ==============================
window.handleLogout = () => {
    localStorage.removeItem("userEmail");
    showMessage("Logged out. Redirecting...", "success");
    setTimeout(() => window.location.href = "landing.html", 1000);
};

// ==============================
// REGISTRATION HANDLER
// ==============================
window.handleRegistration = async (event) => {
    event.preventDefault();

    const fullName = document.getElementById("full_name").value;
    const paymentMode = document.getElementById("payment").value;

    if (!paymentMode) {
        showMessage("Please select payment mode.", "error");
        return;
    }

    if (!currentUserEmail) {
        showMessage("Login email missing. Please login again.", "error");
        return;
    }

    const courseId = localStorage.getItem("selectedCourseId") || "1";

    // Save name for certificate
    localStorage.setItem("studentName", fullName);

    // ✅ Mark enrolled (EXACT KEY explain1.js expects)
    localStorage.setItem(
        `${currentUserEmail}_course_${courseId}`,
        JSON.stringify({ enrolled: true })
    );

    // ✅ REQUIRED by explain1.js
    localStorage.setItem("selectedCourseId", courseId);

    showMessage("Enrollment successful! Redirecting...", "success");

    // ✅ Guaranteed redirect
    window.location.assign("explain1.html");
};

   


// ==============================
// FIREBASE INIT (EMAIL OVERRIDDEN BY LOCALSTORAGE)
// ==============================
async function initFirebase() {
    const emailInput = document.getElementById("email");
    const fullNameInput = document.getElementById("full_name");

    // Always use localStorage email
    const storedEmail = localStorage.getItem("userEmail") || localStorage.getItem("currentUser");

    if (storedEmail) {
        currentUserEmail = storedEmail;
        emailInput.value = storedEmail;
        emailInput.readOnly = true;
        fullNameInput.placeholder = storedEmail.split("@")[0];
    } else {
        emailInput.value = "Login email missing";
        fullNameInput.placeholder = "";
        currentUserEmail = null;
    }

    // Firebase still initializes ONLY for UID usage
    try {
        const app = firebaseConfig ? initializeApp(firebaseConfig) : null;
        auth = app ? getAuth(app) : null;
        db = app ? getFirestore(app) : null;

        if (auth) {
            const userCred = await signInAnonymously(auth);
            currentUserId = userCred.user.uid;
        }

    } catch (e) {
        console.warn("Firebase not initialized or not required.");
    }
}

// Initialize Firebase
initFirebase();
