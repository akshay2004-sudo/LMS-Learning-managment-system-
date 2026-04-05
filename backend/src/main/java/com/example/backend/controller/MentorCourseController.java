package com.example.backend.controller;

import com.example.backend.model.Course;
import com.example.backend.model.CourseVideo;
import com.example.backend.repo.CourseRepository;
import com.example.backend.repo.CourseVideoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

@RestController
@RequestMapping("/api/mentor/course")
@CrossOrigin(origins = "*")
public class MentorCourseController {

    private final CourseRepository courseRepo;
    private final CourseVideoRepository videoRepo;
    // It's better to externalize this path to application.properties
    private final String UPLOADS_DIR = "D:/codes/backend/uploads/";

    public MentorCourseController(CourseRepository courseRepo, CourseVideoRepository videoRepo) {
        this.courseRepo = courseRepo;
        this.videoRepo = videoRepo;
    }

    private String saveFile(MultipartFile file, String subfolder) throws IOException {
        if (file == null || file.isEmpty()) {
            return null;
        }
        File directory = new File(UPLOADS_DIR + subfolder);
        if (!directory.exists()) {
            directory.mkdirs();
        }
        Path filePath = Paths.get(directory.getAbsolutePath(), file.getOriginalFilename());
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
        return "/" + subfolder + "/" + file.getOriginalFilename();
    }

    // ---------------- SUBMIT COURSE (MULTIPART) ----------------
    @PostMapping(
        value = "/submit",
        consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<Course> submitCourse(

            @RequestParam String name,
            @RequestParam String overview,
            @RequestParam String learnPoints,
            @RequestParam String mentorEmail,
            @RequestParam String mentorName,
            @RequestParam String status,

            @RequestPart MultipartFile coursePhoto,
            @RequestPart MultipartFile introVideo,

            @RequestPart(required = false) MultipartFile[] courseVideos,
            @RequestPart(required = false) MultipartFile[] courseNotes,

            @RequestPart String quiz,
            @RequestPart String finalAssessment
    ) {

        // Build Course object
        Course course = new Course();
        course.setId(null);                  // mentor cannot set ID
        course.setName(name);
        course.setOverview(overview);
        course.setLearnPoints(learnPoints);
        course.setMentorEmail(mentorEmail);
        course.setMentorName(mentorName);
        course.setStatus("PENDING");         // admin approval required

        try {
            // Save actual files to disk
            course.setCoursePhotoPath(saveFile(coursePhoto, "images"));
            course.setIntroVideoPath(saveFile(introVideo, "videos"));
        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }

        Course saved = courseRepo.save(course);

        // 1. Save Course Videos (Content)
        if (courseVideos != null) {
            for (MultipartFile video : courseVideos) {
                try {
                    // Save file to disk
                    String path = saveFile(video, "videos");
                    // Save entity to DB so CourseVideoController can find it
                    CourseVideo cv = new CourseVideo(saved, video.getOriginalFilename(), path, "00:00");
                    videoRepo.save(cv);
                } catch (IOException e) {
                    e.printStackTrace();
                }
            }
        }

        // 2. Save Course Notes
        if (courseNotes != null) {
            for (MultipartFile note : courseNotes) {
                try {
                    // NotesController looks in: uploads/notes/{courseId}/
                    saveFile(note, "notes/" + saved.getId());
                } catch (IOException e) {
                    e.printStackTrace();
                }
            }
        }

        System.out.println("Course submitted: " + saved.getName());
        System.out.println("Quiz JSON: " + quiz);
        System.out.println("Final JSON: " + finalAssessment);

        return ResponseEntity.ok(saved);
    }
}
