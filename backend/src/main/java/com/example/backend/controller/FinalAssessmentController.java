package com.example.backend.controller;
import com.example.backend.model.FinalAssessmentQuestion;
import com.example.backend.model.CourseProgress;
import com.example.backend.repo.CourseRepository;
import com.example.backend.repo.FinalAssessmentQuestionRepository;
import com.example.backend.service.CourseProgressService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/final-assessment")
@CrossOrigin(origins = "*")
public class FinalAssessmentController {

    private final FinalAssessmentQuestionRepository questionRepo;
    private final CourseProgressService progressService;
    private final CourseRepository courseRepo;

    public FinalAssessmentController(
            FinalAssessmentQuestionRepository questionRepo,
            CourseProgressService progressService,
            CourseRepository courseRepo
    ) {
        this.questionRepo = questionRepo;
        this.progressService = progressService;
        this.courseRepo = courseRepo;
    }

    // ---------------- GET QUESTIONS ----------------
    @GetMapping("/{courseId}")
public List<FinalAssessmentQuestion> getQuestions(@PathVariable Long courseId) {

    courseRepo.findById(courseId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));

    return questionRepo.findByCourseIdAndApprovedTrue(courseId);
}


    // ---------------- SUBMIT FINAL SCORE ----------- 
    @PostMapping("/submit")
    public CourseProgress submitFinal(@RequestBody FinalSubmitRequest req) {

        return progressService.completeFinalAssessment(
                req.email,
                req.courseId,
                req.score,
                req.totalVideos
        );
    }

    // DTO -------------------------
    public static class FinalSubmitRequest {
        public String email;
        public Long courseId;
        public int score;
        public int totalVideos;  // frontend passes actual count
    }
}
