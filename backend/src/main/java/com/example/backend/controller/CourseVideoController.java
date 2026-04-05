package com.example.backend.controller;

import com.example.backend.model.Course;
import com.example.backend.model.CourseVideo;
import com.example.backend.repo.CourseRepository;
import com.example.backend.repo.CourseVideoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/videos")
@CrossOrigin(origins = "*")
public class CourseVideoController {

    private final CourseVideoRepository videoRepo;
    private final CourseRepository courseRepo;

    public CourseVideoController(CourseVideoRepository videoRepo,
                                 CourseRepository courseRepo) {
        this.videoRepo = videoRepo;
        this.courseRepo = courseRepo;
    }

    // 🔥 THIS IS WHAT YOUR FRONTEND IS CALLING
    @GetMapping("/{courseId}")
    public List<CourseVideo> getVideosByCourse(@PathVariable Long courseId) {

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));

        return videoRepo.findByCourse(course);
    }
}
