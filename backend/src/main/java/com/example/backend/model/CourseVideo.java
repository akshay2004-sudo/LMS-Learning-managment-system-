package com.example.backend.model;

import jakarta.persistence.*;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "course_videos")
public class CourseVideo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /* ================= REQUIRED CHANGE ================= */

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Course course;

    /* ================= EXISTING FIELDS ================= */

    @Column(nullable = false)
    private String title;

@Column(name = "video_path", nullable = false)
private String videoPath;


    private String duration;

    public CourseVideo() {}

public CourseVideo(Course course, String title, String videoPath, String duration) {
    this.course = course;
    this.title = title;
    this.videoPath = videoPath; // ✅ FIXED
    this.duration = duration;
}


    public Long getId() { return id; }

    public Course getCourse() { return course; }
    public void setCourse(Course course) { this.course = course; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

   public String getVideoPath() {
    return videoPath;
}

public void setVideoPath(String videoPath) {
    this.videoPath = videoPath;
}

    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }
}
