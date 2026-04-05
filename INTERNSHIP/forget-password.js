// forget-password.js (UPDATED)
// Integrates with localStorage 'users' created by signup.js
// - Step1: accept email (identifier)
// - Step2: verify demo OTP (123456)
// - Step3: update password for the user in localStorage
// - Step4: success then redirect to landing.html (which contains login modal)

function showStep(stepId) {
  document.querySelectorAll(".form-step").forEach((step) => {
    step.classList.remove("active");
  });
  const el = document.getElementById(stepId);
  if (el) el.classList.add("active");
}

// Helpers
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem("users") || "[]");
  } catch (e) {
    return [];
  }
}
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// --- Step 1: Handle Request ---
function handleStep1() {
  const identifier = document.getElementById("email_or_phone").value.trim();

  if (!identifier) {
    alert("Please enter your registered email address.");
    return false;
  }

  // only allow email flow for now
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)) {
    alert("Please enter a valid email address.");
    return false;
  }

  // check user exists
  const users = getUsers();
  const user = users.find(u => u.email === identifier);
  if (!user) {
    alert("No account found with this email. Please check or sign up first.");
    return false;
  }

  // save identifier in sessionStorage for later steps
  sessionStorage.setItem("fp_identifier", identifier);

  // show step 2 UI with identifier displayed
  document.getElementById("user-identifier").textContent = identifier;
  showStep("step2");

  // in a real app you'd call your backend to send a code. For demo we use 123456.
  console.log("Demo: Reset code = 123456 (sent to " + identifier + ")");
  return false; // prevent reload
}

// --- Step 2: Handle OTP ---
function handleStep2() {
  const otp = (document.getElementById("otp").value || "").trim();
  if (!otp) {
    alert("Please enter the 6-digit code sent to your email.");
    return false;
  }

  // Demo OTP check
  if (otp === "123456") {
    showStep("step3");
  } else {
    alert("Invalid code. (Hint: Try 123456 for this demo)");
    return false;
  }
  return false;
}

// --- Step 3: Handle Password Reset ---
function handleStep3() {
  const newPassword = (document.getElementById("new-password").value || "").trim();
  const confirmPassword = (document.getElementById("confirm-password").value || "").trim();
  const errorDiv = document.getElementById("error-msg");
  errorDiv.textContent = "";

  if (!newPassword || !confirmPassword) {
    errorDiv.textContent = "Please fill both fields.";
    return false;
  }

  if (newPassword !== confirmPassword) {
    errorDiv.textContent = "Passwords do not match.";
    return false;
  }

  if (newPassword.length < 6) {
    errorDiv.textContent = "Password must be at least 6 characters.";
    return false;
  }

  // Get identifier from previous step
  const identifier = sessionStorage.getItem("fp_identifier");
  if (!identifier) {
    errorDiv.textContent = "Session expired. Please restart the reset flow.";
    return false;
  }

  // Load users and update password
  const users = getUsers();
  const idx = users.findIndex(u => u.email === identifier);
  if (idx === -1) {
    errorDiv.textContent = "No account found for " + identifier;
    return false;
  }

  users[idx].password = newPassword;
  saveUsers(users);

  console.log("Password updated for", identifier);

  // Clear the identifier from sessionStorage
  sessionStorage.removeItem("fp_identifier");

  showStep("step4");

  // Redirect to landing.html (which contains login modal). Adjust if your login page is different.
  setTimeout(() => {
    window.location.href = "landing.html";
  }, 2000);

  return false;
}

// Initialize the page
showStep("step1");
