package com.example.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "course_notes")
public class CourseNote {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /* ================= REQUIRED RELATION ================= */

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    /* ================= REQUIRED FIELD ================= */

    @Column(nullable = false)
    private String notePath; // PDF or image file path

    /* ================= CONSTRUCTORS ================= */

    public CourseNote() {}

    public CourseNote(Course course, String notePath) {
        this.course = course;
        this.notePath = notePath;
    }

    /* ================= GETTERS ================= */

    public Long getId() {
        return id;
    }

    public Course getCourse() {
        return course;
    }

    public String getNotePath() {
        return notePath;
    }

    /* ================= SETTERS ================= */

    public void setCourse(Course course) {
        this.course = course;
    }

    public void setNotePath(String notePath) {
        this.notePath = notePath;
    }
}
