package com.example.backend.controller;

import com.example.backend.model.Result;
import com.example.backend.model.CourseProgress;
import com.example.backend.service.CourseProgressService;
import com.example.backend.repo.ResultRepo;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/results")
public class ResultController {

    private final ResultRepo repo;
    private final CourseProgressService progressService;

    public ResultController(ResultRepo repo, CourseProgressService progressService) {
        this.repo = repo;
        this.progressService = progressService;
    }

    // ---------------- SAVE FINAL-ASSESSMENT SCORE ----------------
    @PostMapping
    public CourseProgress saveFinalResult(@RequestBody Result r) {

        // Save local JSON score
        r.setCompletionDate(LocalDate.now().toString());
        repo.save(r);

        // Update backend progress
        return progressService.completeFinalAssessment(
            r.getEmail(),
            Long.valueOf(r.getCourseId()), // ✅ REQUIRED FIX
            r.getScore(),
            0
        );
    }
}
    