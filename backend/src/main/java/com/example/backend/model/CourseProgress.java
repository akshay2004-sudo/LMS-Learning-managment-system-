package com.example.backend.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "course_progress")
public class CourseProgress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;

    /* ================= REQUIRED CHANGE ================= */

@ManyToOne(fetch = FetchType.LAZY)
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
private Course course;

    // Store every video user watched
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "watched_videos", joinColumns = @JoinColumn(name = "progress_id"))
    @Column(name = "video_id")
    private Set<String> watchedVideos = new HashSet<>();

    @Column(name = "quiz_completed")
    private Boolean quizCompleted = false;

    @Column(name = "video_completed")
    private Boolean videoCompleted = false;

    @Column(name = "final_assessment_completed")
    private Boolean finalAssessmentCompleted = false;

    @Column(name = "final_score")
    private Integer finalScore = 0;

    private Integer progress = 0;

    private LocalDate completionDate;

    // ===================== GETTERS =====================
    public Long getId() { return id; }
    public String getEmail() { return email; }
    public Course getCourse() { return course; }
    public Set<String> getWatchedVideos() { return watchedVideos; }
    public boolean isQuizCompleted() { return quizCompleted; }
    public boolean isVideoCompleted() { return videoCompleted; }
    public boolean isFinalAssessmentCompleted() { return finalAssessmentCompleted; }
    public int getFinalScore() { return finalScore; }
    public int getProgress() { return progress; }
    public LocalDate getCompletionDate() { return completionDate; }

    // ===================== SETTERS =====================
    public void setEmail(String email) { this.email = email; }
    public void setCourse(Course course) { this.course = course; }
    public void setWatchedVideos(Set<String> watchedVideos) { this.watchedVideos = watchedVideos; }
    public void setQuizCompleted(boolean quizCompleted) { this.quizCompleted = quizCompleted; }
    public void setVideoCompleted(boolean videoCompleted) { this.videoCompleted = videoCompleted; }
    public void setFinalAssessmentCompleted(boolean finalAssessmentCompleted) { this.finalAssessmentCompleted = finalAssessmentCompleted; }
    public void setFinalScore(int finalScore) { this.finalScore = finalScore; }
    public void setProgress(int progress) { this.progress = progress; }
    public void setCompletionDate(LocalDate completionDate) { this.completionDate = completionDate; }
}
