package com.example.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class Result {

    private Long id;
    private String email;
    private String studentName;
    private int courseId;
    private int score;
    private String completionDate;

    public Result() {}

    public Result(Long id, String email, String studentName, int courseId, int score, String completionDate) {
        this.id = id;
        this.email = email;
        this.studentName = studentName;
        this.courseId = courseId;
        this.score = score;
        this.completionDate = completionDate;
    }

    // -------- GETTERS & SETTERS --------

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }

    public int getCourseId() { return courseId; }
    public void setCourseId(int courseId) { this.courseId = courseId; }

    public int getScore() { return score; }
    public void setScore(int score) { this.score = score; }

    public String getCompletionDate() { return completionDate; }
    public void setCompletionDate(String completionDate) { this.completionDate = completionDate; }
}
