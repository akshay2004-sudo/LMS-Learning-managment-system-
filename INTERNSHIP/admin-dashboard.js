if (localStorage.getItem("isLoggedIn") !== "true") {
  alert("Please login first.");
  window.location.href = "landing.html";
}
const role = localStorage.getItem("role");
const adminEmail = localStorage.getItem("userEmail");
const adminName = localStorage.getItem("userName");
if (role !== "admin") {
  alert("Admin access only!");
  window.location.href = "landing.html";
}
document.getElementById("admin-email-display").textContent =
  adminName || adminEmail;
document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle-btn");
  const sunIcon = document.getElementById("theme-icon-sun");
  const moonIcon = document.getElementById("theme-icon-moon");
  if (!themeBtn) return; 
  function applyTheme(theme) {
    if (theme === "dark") {
      htmlEl.classList.add("dark");
      sunIcon.classList.remove("hidden");
      moonIcon.classList.add("hidden");
    } else {
      htmlEl.classList.remove("dark");
      sunIcon.classList.add("hidden");
      moonIcon.classList.remove("hidden");
    }
  }
  const savedTheme = localStorage.getItem("theme") || "light";
  applyTheme(savedTheme);
  themeBtn.addEventListener("click", () => {
    const newTheme = htmlEl.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  });
});
document.querySelectorAll(".sidebar-link").forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll(".sidebar-link").forEach((x) =>
      x.classList.remove("active")
    );
    btn.classList.add("active");
    document.querySelectorAll(".page-content").forEach((page) =>
      page.classList.add("hidden")
    );
    document.getElementById("page-" + btn.dataset.page).classList.remove("hidden");
  };
});
async function fetchUsersFromBackend() {
  try {
    const res = await fetch("http://localhost:8080/api/admin/users");
    const users = await res.json();
    localStorage.setItem("users", JSON.stringify(users));
    renderUsersPage();
    renderDashboard();
  } catch (err) {
    console.error("Failed loading users:", err);
  }
}
function renderUsersPage() {
  const tbody = document.getElementById("users-table-body");
  tbody.innerHTML = "";
  const users = JSON.parse(localStorage.getItem("users") || "[]");
 users
  .filter(u => u.role !== "admin")
  .forEach((u) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td>${u.role}</td>
      <td>
        <button class="btn btn-ghost" onclick="openEditUser(${u.id})">Edit</button>
        <button class="btn btn-danger" onclick="deleteUser(${u.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}
const modalUser = document.getElementById("modal-user");
const roleSelect = document.getElementById("user-role");
const mentorLimitBox = document.getElementById("mentor-course-limit-box");
roleSelect.onchange = () => {
  if (roleSelect.value === "mentor") mentorLimitBox.classList.remove("hidden");
  else mentorLimitBox.classList.add("hidden");
};
document.getElementById("open-add-user").onclick = () => openAddUser();
document.getElementById("user-cancel").onclick = () => modalUser.classList.add("hidden");
function openAddUser() {
  modalUser.classList.remove("hidden");
  document.getElementById("modal-user-title").innerText = "Add User";
  document.getElementById("user-form").reset();
  mentorLimitBox.classList.add("hidden");
  document.getElementById("user-form").dataset.id = "";
}
async function openEditUser(id) {
  try {
    const res = await fetch(`http://localhost:8080/api/admin/users/${id}`);
    const u = await res.json();
    modalUser.classList.remove("hidden");
    document.getElementById("modal-user-title").innerText = "Edit User";
    document.getElementById("user-name").value = u.name;
    document.getElementById("user-email").value = u.email;
    document.getElementById("user-password").value = "";
    document.getElementById("user-role").value = u.role;
    if (u.role === "mentor") {
      mentorLimitBox.classList.remove("hidden");
      document.getElementById("mentor-course-limit").value = u.maxCourses || 1;
    }
    document.getElementById("user-form").dataset.id = id;
  } catch (err) {
    console.error("Error loading user:", err);
  }
}
document.getElementById("user-form").onsubmit = async (e) => {
  e.preventDefault();
  const id = document.getElementById("user-form").dataset.id;
  const name = document.getElementById("user-name").value;
  const email = document.getElementById("user-email").value;
  const password = document.getElementById("user-password").value;
  const role = document.getElementById("user-role").value;
  let maxCourses = null;
  if (role === "mentor") {
    maxCourses = Number(document.getElementById("mentor-course-limit").value);
  }
  const body = { name, email, password, role, maxCourses };
  try {
    if (id === "") {
      await fetch("http://localhost:8080/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } else {
      await fetch(`http://localhost:8080/api/admin/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    }
    modalUser.classList.add("hidden");
    fetchUsersFromBackend();
  } catch (err) {
    console.error("Save user failed:", err);
  }
};
async function deleteUser(id) {
  if (!confirm("Delete this user?")) return;
  try {
    await fetch(`http://localhost:8080/api/admin/users/${id}`, {
      method: "DELETE",
    });
    fetchUsersFromBackend();
  } catch (err) {
    console.error("Error deleting user:", err);
  }
}
async function fetchCoursesFromBackend() {
  try {
    const res = await fetch("http://localhost:8080/api/courses");
    const courses = await res.json();
    localStorage.setItem("courses", JSON.stringify(courses));
    renderCoursesPage();
    renderDashboard();
  } catch (err) {
    console.error("Loading courses failed:", err);
  }
}
async function fetchPendingCoursesFromBackend() {
  try {
    const res = await fetch("http://localhost:8080/api/admin/course/status/pending");
const pending = await res.json();
localStorage.setItem(
  "pendingCourses",
  JSON.stringify(Array.isArray(pending) ? pending : [])
);
    renderDashboard();
  } catch (err) {
    console.error("Loading pending courses failed:", err);
    localStorage.setItem("pendingCourses", "[]");
  }
}
function renderCoursesPage() {
  const tbody = document.getElementById("courses-table-body");
  tbody.innerHTML = "";
  const courses = JSON.parse(localStorage.getItem("courses") || "[]");
  courses.forEach((c) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${c.name}</td>
      <td>${c.mentorEmail}</td>
      <td>${c.status}</td>
      <td>
        ${c.status === "PENDING"
          ? `<button class="btn btn-primary" onclick="approveCourse(${c.id})">Approve</button>
             <button class="btn btn-danger" onclick="rejectCourse(${c.id})">Reject</button>`
          : ""}
        <button class="btn btn-danger" onclick="deleteCourse(${c.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}
async function approveCourse(id) {
  if (!confirm("Approve this course?")) return;

await fetch(`http://localhost:8080/api/admin/course/${id}/approve`, {
  method: "PUT",
});
let pending = JSON.parse(localStorage.getItem("pendingCourses") || "[]");
pending = pending.filter(c => c.id !== id);
localStorage.setItem("pendingCourses", JSON.stringify(pending));
fetchCoursesFromBackend();
renderDashboard();
}
async function rejectCourse(id) {
  if (!confirm("Reject this course?")) return;

  await fetch(`http://localhost:8080/api/admin/course/${id}/reject`, {
    method: "PUT",
  });
  let pending = JSON.parse(localStorage.getItem("pendingCourses") || "[]");
  pending = pending.filter(c => c.id !== id);
  localStorage.setItem("pendingCourses", JSON.stringify(pending));
  renderDashboard();
}
async function deleteCourse(id) {
  if (!confirm("Delete course?")) return;
 await fetch(`http://localhost:8080/api/courses/${id}`, {
  method: "DELETE",
});
  fetchCoursesFromBackend();
}
function renderDashboard() {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const courses = JSON.parse(localStorage.getItem("courses") || "[]");
let pending;
try {
  pending = JSON.parse(localStorage.getItem("pendingCourses"));
  if (!Array.isArray(pending)) pending = [];
} catch {
  pending = [];
}
  if (!Array.isArray(pending)) pending = [];
  document.getElementById("total-users").innerText = users.length;
  document.getElementById("total-courses").innerText =
    courses.length + pending.length;
  const pendingList = document.getElementById("pending-list");
  pendingList.innerHTML = "";
  pending.forEach((c) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
<strong>${c.name}</strong>
<p class="muted">${c.overview || ""}</p>
      <button class="btn btn-primary" onclick="approveCourse(${c.id})">Approve</button>
      <button class="btn btn-danger" onclick="rejectCourse(${c.id})">Reject</button>
    `;
    pendingList.appendChild(div);
  });
}
document.getElementById("logout").onclick = () => {
  localStorage.clear();
  window.location.href = "landing.html";
};
fetchUsersFromBackend();
fetchCoursesFromBackend();
fetchPendingCoursesFromBackend();
renderDashboard();