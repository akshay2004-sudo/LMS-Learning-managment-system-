package com.example.backend.controller;

import com.example.backend.model.CourseProgress;
import com.example.backend.service.CourseProgressService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.*;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins = "*")
public class ProgressController {

    private final CourseProgressService service;

    public ProgressController(CourseProgressService service) {
        this.service = service;
    }

    @GetMapping("/enrolled")
public Map<String, Boolean> isEnrolled(
        @RequestParam String email,
        @RequestParam Long courseId
) {
    boolean enrolled = service.find(email, courseId).isPresent();
    return Map.of("enrolled", enrolled);
}

    // ==========================================================
    // 1️⃣ GET PROGRESS FOR ALL COURSES OF A USER
    // ==========================================================
    @GetMapping("/courses/{email}")
    public List<Map<String, Object>> getCourses(@PathVariable String email) {

        List<CourseProgress> list = service.findAllByEmail(email);
        List<Map<String, Object>> result = new ArrayList<>();

        for (CourseProgress p : list) {

            Map<String, Object> obj = new HashMap<>();
            obj.put("courseId", p.getCourse().getId());
            obj.put("courseName", p.getCourse().getName());
            obj.put("progress", p.getProgress());

            result.add(obj);
        }

        return result;
    }

    // ==========================================================
    // 3️⃣ MARK VIDEO COMPLETED (50% weight)
    // ==========================================================
    @PostMapping("/video")
    public CourseProgress markVideo(@RequestBody VideoRequest req) {
        return service.markVideo(
                req.email,
                req.courseId,
                req.videoId,
                req.totalVideos
        );
    }

    // ==========================================================
    // 4️⃣ MARK QUIZ COMPLETED (25% weight)
    // ==========================================================
    @PostMapping("/quiz")
    public CourseProgress markQuiz(@RequestBody QuizRequest req) {
        return service.completeQuiz(
                req.email,
                req.courseId,
                req.totalVideos,
                req.correctAnswers,
                req.totalQuestions
        );
    }

    // ==========================================================
    // 5️⃣ GET SINGLE COURSE PROGRESS
    // ==========================================================
    @GetMapping
    public CourseProgress getSingleProgress(
            @RequestParam String email,
            @RequestParam Long courseId
    ) {
        return service.getOrCreate(email, courseId);

    }

    // ==========================================================
    // DTO REQUEST OBJECTS
    // ==========================================================
    public static class VideoRequest {
        public String email;
        public Long courseId;
        public String videoId;
        public int totalVideos;
    }

    public static class QuizRequest {
        public String email;
        public Long courseId;
        public int totalVideos;
        public int correctAnswers;
        public int totalQuestions;
    }
}
    