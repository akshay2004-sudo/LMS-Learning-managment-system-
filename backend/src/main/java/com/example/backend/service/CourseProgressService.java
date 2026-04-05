package com.example.backend.service;

import com.example.backend.model.Course;
import com.example.backend.model.CourseProgress;
import com.example.backend.repo.CourseProgressRepository;
import com.example.backend.repo.CourseRepository;
import com.example.backend.repo.CourseVideoRepository;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.Optional;
import java.util.List;

@Service
public class CourseProgressService {

    private final CourseProgressRepository repo;
    private final CourseVideoRepository videoRepo;
    private final CourseRepository courseRepo;

    // LMS Progress Weights
    private static final int VIDEO_WEIGHT = 50;
    private static final int QUIZ_WEIGHT = 25;
    private static final int FINAL_WEIGHT = 25;

    public CourseProgressService(
            CourseProgressRepository repo,
            CourseVideoRepository videoRepo,
            CourseRepository courseRepo
    ) {
        this.repo = repo;
        this.videoRepo = videoRepo;
        this.courseRepo = courseRepo;
    }

    // ----------------------------------------------------------
    // GET OR CREATE COURSE PROGRESS ENTRY
    // ----------------------------------------------------------
    public CourseProgress getOrCreate(String email, Long courseId) {

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));

        return repo.findByEmailAndCourseId(email, courseId)
                .orElseGet(() -> {
                    CourseProgress p = new CourseProgress();
                    p.setEmail(email);
                    p.setCourse(course);
                    p.setProgress(0);
                    p.setQuizCompleted(false);
                    p.setFinalAssessmentCompleted(false);
                    p.setVideoCompleted(false);
                    return repo.save(p);
                });
    }

    // ----------------------------------------------------------
    // MARK VIDEO AS COMPLETED (50%)
    // ----------------------------------------------------------
    public CourseProgress markVideo(String email, Long courseId, String videoId, int totalVideos) {

        CourseProgress p = getOrCreate(email, courseId);

        p.getWatchedVideos().add(videoId);

        int tv = resolveTotalVideos(courseId, totalVideos);
        calculateProgress(p, tv);
        applyCompletionDate(p);

        return repo.save(p);
    }

    // ----------------------------------------------------------
    // MARK QUIZ COMPLETED (25%)
    // ----------------------------------------------------------
    public CourseProgress completeQuiz(String email, Long courseId, int totalVideos, int correctAnswers, int totalQuestions) {

        CourseProgress p = getOrCreate(email, courseId);

        // Only pass if ALL questions are correct
        boolean passed = (totalQuestions > 0) && (correctAnswers == totalQuestions);
        p.setQuizCompleted(passed);

        int tv = resolveTotalVideos(courseId, totalVideos);
        calculateProgress(p, tv);
        applyCompletionDate(p);

        return repo.save(p);
    }

    // ----------------------------------------------------------
    // FINAL ASSESSMENT (25%)
    // ----------------------------------------------------------
    public CourseProgress completeAssessment(
            String email,
            Long courseId,
            int score,
            int totalVideos
    ) {
        CourseProgress p = getOrCreate(email, courseId);

        boolean passed = score >= 15;
        p.setFinalAssessmentCompleted(passed);
        p.setFinalScore(score);

        if (passed) {
            int tv = resolveTotalVideos(courseId, totalVideos);
            calculateProgress(p, tv);
        }

        applyCompletionDate(p);
        return repo.save(p);
    }
    // ----------------------------------------------------------
// ENROLL USER INTO COURSE (NO PROGRESS YET)
// ----------------------------------------------------------
public CourseProgress enroll(String email, Long courseId) {
    // getOrCreate already does exactly what enrollment needs
    return getOrCreate(email, courseId);
}


    public CourseProgress completeAssessment(String email, Long courseId, int score) {
        return completeAssessment(email, courseId, score, 0);
    }

    public CourseProgress completeFinalAssessment(String email, Long courseId, int score, int totalVideos) {
        return completeAssessment(email, courseId, score, totalVideos);
    }

    public CourseProgress completeFinalAssessment(String email, Long courseId, int score) {
        return completeAssessment(email, courseId, score, 0);
    }

    // ----------------------------------------------------------
    // CALCULATE PROGRESS
    // ----------------------------------------------------------
    private void calculateProgress(CourseProgress p, int totalVideos) {

        int percent = 0;

        int completedVideos = p.getWatchedVideos().size();

        double videoRatio = (totalVideos > 0)
                ? (double) completedVideos / totalVideos
                : 0;

        if (videoRatio >= 1.0) {
            p.setVideoCompleted(true);
        }

        percent += (int) (videoRatio * VIDEO_WEIGHT);

        if (p.isQuizCompleted()) percent += QUIZ_WEIGHT;
        if (p.isFinalAssessmentCompleted()) percent += FINAL_WEIGHT;

        p.setProgress(Math.min(percent, 100));
    }

    // ----------------------------------------------------------
    // APPLY COMPLETION DATE
    // ----------------------------------------------------------
    private void applyCompletionDate(CourseProgress p) {
        if (p.getProgress() == 100 && p.getCompletionDate() == null) {
            p.setCompletionDate(LocalDate.now());
        }
    }

    // ----------------------------------------------------------
    // FETCH METHODS
    // ----------------------------------------------------------
    public Optional<CourseProgress> find(String email, Long courseId) {
        return repo.findByEmailAndCourseId(email, courseId);
    }

    public List<CourseProgress> getUserCourses(String email) {
        return repo.findAllByEmail(email);
    }

    public List<CourseProgress> findAllByEmail(String email) {
        return getUserCourses(email);
    }

    // ----------------------------------------------------------
    // Resolve number of videos
    // ----------------------------------------------------------
// ----------------------------------------------------------
// Resolve number of videos
// ----------------------------------------------------------
private int resolveTotalVideos(Long courseId, int totalVideos) {
    if (totalVideos > 0) return totalVideos;

    try {
        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (videoRepo != null) {
           return videoRepo.findByCourse(course).size();
        }
    } catch (Exception ignored) {}

    return 0;
}

}
