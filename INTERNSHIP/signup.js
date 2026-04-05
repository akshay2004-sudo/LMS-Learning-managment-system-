// THEME TOGGLE
const html = document.documentElement;
document.getElementById("themeToggle").onclick = () => {
    html.classList.toggle("dark");
    localStorage.setItem(
        "theme",
        html.classList.contains("dark") ? "dark" : "light"
    );
};

// LOAD THEME
if (localStorage.getItem("theme") === "dark") html.classList.add("dark");

// EMAIL ROLE CHECK
function isBlockedEmail(email) {
    return email.includes("@mentor") || email.includes("@admin");
}

// ✅ GMAIL VALIDATION (ADDED)
function isValidGmail(email) {
    return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
}

// SIGNUP
document.getElementById("signupBtn").onclick = async () => {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirm").value;

    if (!name || !email || !password || !confirm) {
        alert("All fields are required");
        return;
    }

    // ✅ GMAIL CHECK (ADDED)
    if (!isValidGmail(email)) {
        alert("Invalid email. Please enter a valid @gmail.com address");
        return;
    }

    if (password !== confirm) {
        alert("Passwords do not match");
        return;
    }

    if (isBlockedEmail(email)) {
        alert("Mentor and Admin accounts cannot sign up here");
        return;
    }

    const res = await fetch("http://localhost:8080/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name,
            email,
            password,
            role: "student"
        })
    });

    if (!res.ok) {
        alert("Signup failed");
        return;
    }

    // AUTO LOGIN (STUDENT ONLY)
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("role", "student");
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userName", name);

    window.location.href = "landing.html";
};