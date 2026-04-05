package com.example.backend.controller;

import com.example.backend.model.Course;
import com.example.backend.repo.CourseRepository;
import com.example.backend.repo.CourseVideoRepository;
import com.example.backend.repo.CourseProgressRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseRepository repo;
    private final CourseVideoRepository videoRepo;
    private final CourseProgressRepository progressRepo;

    public CourseController(
            CourseRepository repo,
            CourseVideoRepository videoRepo,
            CourseProgressRepository progressRepo
    ) {
        this.repo = repo;
        this.videoRepo = videoRepo;
        this.progressRepo = progressRepo;
    }

    @GetMapping
    public List<Course> all() {
        return repo.findAll();
    }

   @GetMapping("/{id}")
public Course get(@PathVariable Long id) {
    return repo.findById(id)
            .orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found")
            );
}


    @PostMapping
    public Course create(@RequestBody Course course) {
        return repo.save(course);
    }

    @PutMapping("{id}")
    public Course update(@PathVariable Long id, @RequestBody Course course) {
        course.setId(id);
        return repo.save(course);
    }

    @DeleteMapping("{id}")
    public void delete(@PathVariable Long id) {
        // ✅ Ensure course exists
        Course course = repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));

        // ✅ This works because of ON DELETE CASCADE
        repo.delete(course);
    }
}
