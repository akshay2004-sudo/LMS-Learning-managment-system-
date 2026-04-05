package com.example.backend.service;

import com.example.backend.model.User;
import com.example.backend.repo.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository repo;
    private final BCryptPasswordEncoder encoder;

    public UserService(UserRepository repo, BCryptPasswordEncoder encoder){
        this.repo = repo;
        this.encoder = encoder;
    }

    /* ============================
       BASIC QUERIES
    ============================ */

    public List<User> findAll() {
        return repo.findAll();
    }

    public Optional<User> findByEmail(String email) {
        return repo.findByEmail(email);
    }

    public Optional<User> findById(Long id) {
        return repo.findById(id);
    }

    /* ============================
       CREATE USER (Admin panel)
    ============================ */
    public User createUser(User u) {
        // Hash password before saving
        u.setPassword(encoder.encode(u.getPassword()));
        return repo.save(u);
    }

    /* ============================
       UPDATE USER
    ============================ */
    public User updateUser(Long id, User newData) {
        return repo.findById(id).map(u -> {

            u.setName(newData.getName());
            u.setEmail(newData.getEmail());

            if (newData.getPassword() != null && !newData.getPassword().isEmpty()) {
                u.setPassword(encoder.encode(newData.getPassword()));
            }

            u.setRole(newData.getRole());
            u.setMaxCourses(newData.getMaxCourses());

            return repo.save(u);

        }).orElseThrow(() ->
                new RuntimeException("User not found with ID: " + id)
        );
    }

    /* ============================
       DELETE USER
    ============================ */
    public void deleteUser(Long id) {
        repo.deleteById(id);
    }

    /* ============================
       AUTHENTICATION
    ============================ */
    public boolean checkPassword(User user, String rawPassword) {
        return encoder.matches(rawPassword, user.getPassword());
    }
    /* ============================
   SAVE USER (Signup)
============================ */
public User save(User user) {
    user.setPassword(encoder.encode(user.getPassword()));
    return repo.save(user);
}

}
