package com.example.backend.repo;

import com.example.backend.model.FinalAssessmentQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FinalAssessmentQuestionRepository extends JpaRepository<FinalAssessmentQuestion, Long> {
    List<FinalAssessmentQuestion> findByCourseIdAndApprovedTrue(Long courseId);

    // Get questions for a given course
    List<FinalAssessmentQuestion> findByCourseId(Long courseId);
}
