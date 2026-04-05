package com.example.backend.repo;

import com.example.backend.model.FinalAssessmentResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FinalAssessmentRepository extends JpaRepository<FinalAssessmentResult, Long> {

    List<FinalAssessmentResult> findByEmailAndCourseId(String email, Long courseId);
}
