package com.example.backend.controller;

import com.example.backend.model.Course;
import com.example.backend.repo.CourseRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import com.example.backend.repo.QuizRepository;
import com.example.backend.repo.FinalAssessmentQuestionRepository;

import java.util.List;

@RestController
@RequestMapping("/api/admin/course")
@CrossOrigin(origins = "*")
public class AdminCourseController {

    private final CourseRepository courseRepo;
private final QuizRepository quizRepo;
private final FinalAssessmentQuestionRepository finalRepo;

    public AdminCourseController(
        CourseRepository courseRepo,
        QuizRepository quizRepo,
        FinalAssessmentQuestionRepository finalRepo
) {
    this.courseRepo = courseRepo;
    this.quizRepo = quizRepo;
    this.finalRepo = finalRepo;
}


    // ---------------- VIEW PENDING COURSES ----------------
    @GetMapping("/status/pending")
    public List<Course> getPendingCourses() {
        return courseRepo.findByStatus("PENDING");
    }

    // ---------------- APPROVE COURSE ----------------
@PutMapping("/{courseId}/approve")
public Course approveCourse(@PathVariable Long courseId) {

    Course course = courseRepo.findById(courseId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));

    // 1️⃣ Approve course
    course.setStatus("APPROVED");
    Course savedCourse = courseRepo.save(course);

    // 2️⃣ Approve ALL quiz questions of this course
    quizRepo.findByCourse_Id(courseId).forEach(q -> {
        q.setApproved(true);
        quizRepo.save(q);
    });

    // 3️⃣ Approve ALL final assessment questions
    finalRepo.findByCourseId(courseId).forEach(q -> {
        q.setApproved(true);
        finalRepo.save(q);
    });

    return savedCourse;
}

    // ---------------- REJECT COURSE ----------------
    @PutMapping("/{courseId}/reject")    // ✅ FIXED
    public Course rejectCourse(@PathVariable Long courseId) {

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));

        course.setStatus("REJECTED");
        return courseRepo.save(course);
    }
}
