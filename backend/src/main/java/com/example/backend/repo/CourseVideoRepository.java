package com.example.backend.repo;

import com.example.backend.model.Course;
import com.example.backend.model.CourseVideo;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CourseVideoRepository extends JpaRepository<CourseVideo, Long> {
    List<CourseVideo> findByCourse(Course course);
    void deleteByCourse_Id(Long courseId);
}
