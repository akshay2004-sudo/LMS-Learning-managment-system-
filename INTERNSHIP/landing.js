document.addEventListener("DOMContentLoaded", () => {

    // -------------------------------------------------
    // DOM ELEMENTS
    // -------------------------------------------------
    const htmlElement = document.documentElement;
    const themeToggleBtn = document.getElementById("theme-toggle-btn");
    const themeIconSun = document.getElementById("theme-icon-sun");
    const themeIconMoon = document.getElementById("theme-icon-moon");

    const loginModal = document.getElementById("login-modal");
    const showLoginBtn = document.getElementById("show-login-btn");
    const heroJoinBtn = document.getElementById("hero-join-btn");
    const closeModalBtn = document.getElementById("close-modal-btn");

    const loginForm = document.getElementById("login-form");
    const emailInput = document.getElementById("email-input");
    const passwordInput = document.getElementById("password-input");
    const errorMessage = document.getElementById("error-message");

    const navLoggedIn = document.getElementById("nav-logged-in");
    const navLoggedOut = document.getElementById("nav-logged-out");
    const profileAvatar = document.getElementById("profile-avatar");
    const logoutBtn = document.getElementById("logout-btn");

    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    const toast = document.getElementById("toast-notification");
    const toastMessage = document.getElementById("toast-message");


    // -------------------------------------------------
    // THEME TOGGLE
    // -------------------------------------------------
    const setTheme = (theme) => {
        if (theme === "dark") {
            htmlElement.classList.add("dark");
            themeIconSun.classList.remove("hidden");
            themeIconMoon.classList.add("hidden");
        } else {
            htmlElement.classList.remove("dark");
            themeIconMoon.classList.remove("hidden");
            themeIconSun.classList.add("hidden");
        }
        localStorage.setItem("theme", theme);
    };

    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (savedTheme) setTheme(savedTheme);
    else if (systemPrefersDark) setTheme("dark");
    else setTheme("light");

    themeToggleBtn.addEventListener("click", () => {
        const current = htmlElement.classList.contains("dark") ? "dark" : "light";
        setTheme(current === "dark" ? "light" : "dark");
    });


    // -------------------------------------------------
    // LOGIN MODAL
    // -------------------------------------------------
    const openModal = () => {
        loginModal.classList.remove("hidden");
        loginModal.classList.add("flex");
    };

    const closeModal = () => {
        loginModal.classList.add("hidden");
        loginModal.classList.remove("flex");
        errorMessage.classList.add("hidden");
        loginForm.reset();
    };

    showLoginBtn?.addEventListener("click", openModal);
    heroJoinBtn?.addEventListener("click", openModal);
    closeModalBtn?.addEventListener("click", closeModal);

    loginModal?.addEventListener("click", (e) => {
        if (e.target === loginModal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !loginModal.classList.contains("hidden")) closeModal();
    });


    // -------------------------------------------------
    // TOAST
    // -------------------------------------------------
    const showToast = (msg, type = "success") => {
        toastMessage.textContent = msg;
        toast.classList.remove("success", "error");
        toast.classList.add(type);
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 3000);
    };


    // -------------------------------------------------
    // AUTH LOGIC
    // -------------------------------------------------
    const showLoggedInState = () => {
        navLoggedOut.classList.add("hidden");
        navLoggedIn.classList.remove("hidden");

        const avatar = localStorage.getItem("profileImg")
            || "https://placehold.co/100x100/3B82F6/FFFFFF?text=AU";

        profileAvatar.src = avatar;
    };

    const showLoggedOutState = () => {
        navLoggedIn.classList.add("hidden");
        navLoggedOut.classList.remove("hidden");
    };

// ===============================
// AUTH LOGIC (Backend Integrated)
// ===============================
loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    errorMessage.classList.add("hidden");

    try {
        const res = await fetch("http://localhost:8080/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();
        console.log("LOGIN RESPONSE:", data);

        if (data.status !== "success") {
            errorMessage.textContent = data.message || "Invalid login.";
            errorMessage.classList.remove("hidden");
            showToast("Login Failed", "error");
            return;
        }

        // Save login session
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", data.email);
        localStorage.setItem("role", data.role);
        localStorage.setItem("userName", data.name);
        localStorage.setItem("userId", data.id);

        closeModal();
        showToast("Login Successful!");

        // ===============================
        // REDIRECT BASED ON ROLE
        // ===============================
        if (data.role === "admin") {
            window.location.href = "admin-dashboard.html";
        }
        else if (data.role === "mentor") {
            window.location.href = "mentor-dashboard.html";
        }
      else if (data.role === "student") {
    // Stay on same page
    showLoggedInState();
}
        else {
            showToast("Unknown role, contact admin.", "error");
        }

    } catch (err) {
        console.error(err);
        errorMessage.textContent = "Server not responding.";
        errorMessage.classList.remove("hidden");
        showToast("Login Failed", "error");
    }
});



     logoutBtn?.addEventListener("click", () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("currentUser");
        showLoggedOutState();
        showToast("Logged out.");
     });

     if (localStorage.getItem("isLoggedIn") === "true") showLoggedInState();
     else showLoggedOutState();


    // -------------------------------------------------
    // MOBILE MENU
    // -------------------------------------------------
    mobileMenuBtn?.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
    });

    mobileMenu?.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
            mobileMenu.classList.add("hidden");
        }
    });


    // -------------------------------------------------
    // SMOOTH SCROLL
    // -------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute("href"));
            if (target) target.scrollIntoView({ behavior: "smooth" });
        });
    });


    // -------------------------------------------------
    // FETCH COURSES
    // -------------------------------------------------
    fetch("http://localhost:8080/api/courses")
        .then(res => res.json())
        .then(courses => {
            const container = document.getElementById("course-list");
            container.innerHTML = "";

            courses.forEach((course, index) => {
                const courseId = index + 2; // First course = 1

                container.innerHTML += `
                    <div class="glass-panel rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">
                                        <img 
 src="${
   course.coursePhotoPath 
     ? `http://localhost:8080/uploads/images/${course.coursePhotoPath}`
     : 'https://placehold.co/600x400'
 }"
 class="w-full h-48 object-cover"
/>


                                        <div class="p-5">
                                        <h3 class="text-xl font-bold">${course.name}</h3>

                                        <p class="mt-2 text-gray-700 dark:text-gray-300 text-sm">
                                         ${course.overview || ""}
                                    </p>

                                    <a href="#"
                                 class="learn-more-btn mt-4 inline-block text-primary-600 dark:text-primary-400 font-semibold"
                               data-id="${course.id}">

                                Learn More →
                            </a>
                        </div>
                    </div>
                `;
            });
        });


   // -------------------------------------------------
// COURSE REDIRECT LOGIC WITH ENROLLMENT CHECK
// -------------------------------------------------
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("learn-more-btn")) {
        e.preventDefault();

        // User must be logged in
        if (!localStorage.getItem("isLoggedIn")) {
            openModal(); 
            showToast("Please log in to continue", "error");
            return;
        }

        // 🔥 If enrolled already → straight to course (explain page)
       
const email = localStorage.getItem("userEmail");
// FORCE COURSE ID 1 (Fix at Source)
const courseId = 2; 
localStorage.setItem("selectedCourseId", 2);

const enrollKey = `${email}_course_${courseId}`;
const enrollData = JSON.parse(localStorage.getItem(enrollKey) || "{}");

if (enrollData.enrolled === true) {
    window.location.href = "explain1.html";
    return;
}


        // If NOT enrolled → go to registration page 1st time only
        window.location.href = "courses01.html";

    }
});

});
