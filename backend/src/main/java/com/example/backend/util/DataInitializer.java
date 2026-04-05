package com.example.backend.util;

import com.example.backend.model.User;
import com.example.backend.repo.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder encoder;

    public DataInitializer(UserRepository userRepository, BCryptPasswordEncoder encoder) {
        this.userRepository = userRepository;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) throws Exception {
        final String adminEmail = "akshay.admin@cognifly.org.in";
        final String adminPassword = "1234567"; // default admin password — change if you want

        if (userRepository.findByEmail(adminEmail).isEmpty()) {
            User admin = new User();
            admin.setName("Administrator");
            admin.setEmail(adminEmail);
            admin.setPassword(encoder.encode(adminPassword));
            admin.setRole("admin");
            admin.setMaxCourses(null);
            userRepository.save(admin);
            System.out.println("Created default admin: " + adminEmail);
        } else {
            System.out.println("Admin account already present.");
        }
    }
}
