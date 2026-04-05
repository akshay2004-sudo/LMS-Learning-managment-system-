package com.example.backend.model;

import jakarta.persistence.*;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Entity
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /* ================= REQUIRED FIELDS ================= */

    @Column(nullable = false)
    private String name; // course name

    @Column(nullable = false, length = 1000)
    private String overview;

    @Column(nullable = false, length = 2000)
    private String learnPoints;

    @Column(nullable = false)
    private String mentorEmail;

    @Column(nullable = false)
    private String mentorName;

    private String coursePhotoPath;

    private String introVideoPath;

    @Column(nullable = false)
    private String status; // pending / approved / rejected

    /* ================= CONSTRUCTORS ================= */

    public Course() {}

    /* ================= GETTERS ================= */

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getOverview() { return overview; }
    public String getLearnPoints() { return learnPoints; }
    public String getMentorEmail() { return mentorEmail; }
    public String getMentorName() { return mentorName; }
    public String getCoursePhotoPath() { return coursePhotoPath; }
    public String getIntroVideoPath() { return introVideoPath; }
    public String getStatus() { return status; }

    /* ================= SETTERS ================= */

    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setOverview(String overview) { this.overview = overview; }
    public void setLearnPoints(String learnPoints) { this.learnPoints = learnPoints; }
    public void setMentorEmail(String mentorEmail) { this.mentorEmail = mentorEmail; }
    public void setMentorName(String mentorName) { this.mentorName = mentorName; }
    public void setCoursePhotoPath(String coursePhotoPath) { this.coursePhotoPath = coursePhotoPath; }
    public void setIntroVideoPath(String introVideoPath) { this.introVideoPath = introVideoPath; }
    public void setStatus(String status) { this.status = status; }
}
