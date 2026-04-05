package com.example.backend.controller;

import com.example.backend.model.CourseProgress;
import com.example.backend.model.QuizQuestion;
import com.example.backend.repo.QuizRepository;
import com.example.backend.service.CourseProgressService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quiz")
@CrossOrigin(origins = "*")
public class QuizController {

    private final QuizRepository quizRepo;
    private final CourseProgressService progressService;

    public QuizController(QuizRepository quizRepo, CourseProgressService progressService) {
        this.quizRepo = quizRepo;
        this.progressService = progressService;
    }

   // ==========================================================
// FETCH QUESTIONS BY COURSE ID
// frontend calls /api/quiz/{courseId}
// ==========================================================
@GetMapping("/{courseId}")
public List<QuizQuestion> getByCourse(@PathVariable Long courseId) {
    return quizRepo.findByCourseIdAndApprovedTrue(courseId);
}


    // ==========================================================
    // SAVE QUIZ COMPLETION
    // ==========================================================
    @PostMapping("/submit")
public CourseProgress saveQuiz(@RequestBody QuizRequest req) {

    // ✅ PASS ONLY IF ALL ANSWERS ARE CORRECT
    if (req.correctAnswers == req.totalQuestions) {
        return progressService.completeQuiz(
        req.email,
        req.courseId,
        req.totalVideos,
        req.correctAnswers,
        req.totalQuestions
);

    }

    // ❌ FAIL → do NOT mark quiz completed
    return progressService.find(req.email, req.courseId).orElse(null);
}


    // REQUEST DTO
    public static class QuizRequest {
        public String email;
        public Long courseId;   // ✅ CHANGED (int → Long)
        public int totalVideos;
        public int correctAnswers;
        public int totalQuestions;
    }
}
