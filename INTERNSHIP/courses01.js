document.addEventListener('DOMContentLoaded', function() {
const courseId = Number(localStorage.getItem("selectedCourseId"));
if (!courseId) {
  console.error("No courseId found in localStorage");
  return;
}
const userEmail =
  localStorage.getItem("userEmail") ||
  localStorage.getItem("currentUser");
if (userEmail && courseId) {
  const courseKey = `${userEmail}_course_${courseId}`;
  const courseData = JSON.parse(localStorage.getItem(courseKey) || "{}");
}
fetch(`http://localhost:8080/api/courses/${courseId}`)
  .then(res => {
    if (!res.ok) throw new Error("Course API failed");
    return res.json();
  })
  .then(data => {
    const course = Array.isArray(data) ? data[0] : data;
    if (!course) throw new Error("Course data is empty");
    document.getElementById("course-title").innerText = course.name || "Untitled Course";
    document.getElementById("course-overview").innerText =
      course.overview || "No overview available.";
    const learnList = document.getElementById("learn-points");
    learnList.innerHTML = "";
if (course.learnPoints && typeof course.learnPoints === "string") {
  course.learnPoints.split(",").forEach(point => {
    const li = document.createElement("li");
    li.innerText = point.trim();
    learnList.appendChild(li);
  });
} else {
  const li = document.createElement("li");
  li.innerText = "Learning details will be updated soon.";
  learnList.appendChild(li);
}
const videoFrame = document.getElementById("courseVideoFrame");
if (videoFrame && course.introVideoPath) {
  videoFrame.src = `http://localhost:8080/uploads/videos/${course.introVideoPath}`;
  videoFrame.load();
} else {
  console.warn("Intro video missing or video element not found");
}
const img = document.getElementById("course-image");
if (img && course.coursePhotoPath) {
  img.src = `http://localhost:8080${course.coursePhotoPath}`;
}
  })
  .catch(err => {
    console.error("Failed to load course data", err);
  });
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;
  function applyInitialTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      body.setAttribute('data-theme', savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      body.setAttribute('data-theme', 'dark');
    } else {
      body.setAttribute('data-theme', 'light');
    }
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const newTheme =
        body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';

      body.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }
  applyInitialTheme();
  const profileToggle = document.getElementById('profile-toggle');
  const profileMenu = document.getElementById('profile-menu');
  if (profileToggle && profileMenu) {
    profileToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      profileMenu.classList.toggle('show');
    });
  }
  window.addEventListener('click', (event) => {
    if (profileMenu?.classList.contains('show')) {
      if (!profileMenu.contains(event.target) && !profileToggle.contains(event.target)) {
        profileMenu.classList.remove('show');
      }
    }
  });
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.clear();
      sessionStorage.clear();
      window.location.href = "landing.html"; 
    });
  }
const enrollBtn = document.querySelector(".register-button");
if (enrollBtn) {
  enrollBtn.addEventListener("click", () => {
    localStorage.setItem("selectedCourseId", courseId);
  });
}
});
