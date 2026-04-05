package com.example.backend.repo;

import com.example.backend.model.CourseProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CourseProgressRepository extends JpaRepository<CourseProgress, Long> {

    Optional<CourseProgress> findByEmailAndCourseId(String email, Long courseId);

    List<CourseProgress> findAllByEmail(String email);
    void deleteByCourseId(Long courseId);
}
