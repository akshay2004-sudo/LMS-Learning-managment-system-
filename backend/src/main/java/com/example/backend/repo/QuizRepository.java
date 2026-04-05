package com.example.backend.repo;

import com.example.backend.model.QuizQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuizRepository extends JpaRepository<QuizQuestion, Long> {
    List<QuizQuestion> findByCourseIdAndApprovedTrue(long courseId);
    List<QuizQuestion> findByCourse_Id(Long courseId);
}

