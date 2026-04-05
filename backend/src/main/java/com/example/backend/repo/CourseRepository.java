package com.example.backend.repo;

import com.example.backend.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {

    // Needed for admin approval
    List<Course> findByStatus(String status);

    // Needed to fetch mentor’s courses later
    List<Course> findByMentorEmail(String mentorEmail);
}
