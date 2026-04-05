package com.example.backend.controller;

import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "*")
public class NotesController {

    private static final String NOTES_BASE_PATH = "D:/codes/backend/uploads/notes/";

    // ✅ COURSE-SPECIFIC NOTES
    @GetMapping("/list/{courseId}")
    public List<String> listNotesByCourse(@PathVariable Long courseId) {

        List<String> notes = new ArrayList<>();

        File courseDir = new File(NOTES_BASE_PATH + courseId);

        if (!courseDir.exists() || !courseDir.isDirectory()) {
            return notes; // empty list, NOT error
        }

        for (File file : courseDir.listFiles()) {
            if (file.isFile() && file.getName().endsWith(".pdf")) {
                notes.add("/notes/" + courseId + "/" + file.getName());
            }
        }

        return notes;
    }
}
