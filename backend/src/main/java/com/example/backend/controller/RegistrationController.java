package com.example.backend.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/registration")
public class RegistrationController {

    @PostMapping
    public Map<String, Object> register(@RequestBody Map<String, Object> data) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "success");
        response.put("received", data);
        response.put("message", "Registration submitted successfully!");
        return response;
    }
}
