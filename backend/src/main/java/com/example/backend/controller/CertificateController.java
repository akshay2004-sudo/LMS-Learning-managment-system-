package com.example.backend.controller;

import com.example.backend.model.Course;
import com.example.backend.model.CourseProgress;
import com.example.backend.repo.CourseRepository;
import com.example.backend.service.CourseProgressService;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;

@RestController
@RequestMapping("/api/certificate")
@CrossOrigin(origins = "*")
public class CertificateController {

    private final CourseProgressService progressService;
    private final CourseRepository courseRepo;

    public CertificateController(
            CourseProgressService progressService,
            CourseRepository courseRepo
    ) {
        this.progressService = progressService;
        this.courseRepo = courseRepo;
    }

    // ---------------- GENERATE CERTIFICATE ----------------
    @GetMapping
    public void generateCertificate(
            @RequestParam String email,
            @RequestParam Long courseId,
            @RequestParam String studentName,
            HttpServletResponse response
    ) throws IOException {

        CourseProgress progress = progressService.find(email, courseId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Progress not found"));

        if (progress.getProgress() < 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Course not completed");
        }

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));

        response.setContentType("application/pdf");
        response.setHeader(
                "Content-Disposition",
                "attachment; filename=certificate.pdf"
        );

        Document doc = new Document();
        PdfWriter.getInstance(doc, response.getOutputStream());
        doc.open();

        doc.add(new Paragraph("CERTIFICATE OF COMPLETION",
                FontFactory.getFont(FontFactory.HELVETICA_BOLD, 20)));

        doc.add(new Paragraph("\nThis certifies that\n\n"));

        doc.add(new Paragraph(studentName,
                FontFactory.getFont(FontFactory.HELVETICA_BOLD, 16)));

        doc.add(new Paragraph("\nhas successfully completed the course\n\n"));

        doc.add(new Paragraph(course.getName(),
                FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14)));

        doc.add(new Paragraph("\nMentor: " + course.getMentorEmail()));
        doc.add(new Paragraph("Date: " + progress.getCompletionDate()));

        doc.close();
    }
}
