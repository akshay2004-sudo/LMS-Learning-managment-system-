package com.example.backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "final_assessment_results")
public class FinalAssessmentResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;

    /* ================= FIX HERE ================= */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;
    /* ============================================ */

    private int score;

    private boolean passed;

    private LocalDateTime submittedAt;

    public FinalAssessmentResult() {}

    public FinalAssessmentResult(String email, Course course, int score, boolean passed) {
        this.email = email;
        this.course = course;
        this.score = score;
        this.passed = passed;
        this.submittedAt = LocalDateTime.now();
    }

    // ---------- getters ----------
    public Long getId() {
        return id;
    }

    public String getEmail() {
        return email;
    }

    public Course getCourse() {
        return course;
    }

    public int getScore() {
        return score;
    }

    public boolean isPassed() {
        return passed;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }
}
