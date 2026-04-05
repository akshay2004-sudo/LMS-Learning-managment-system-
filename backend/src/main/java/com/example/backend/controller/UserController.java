package com.example.backend.controller;

import com.example.backend.model.User;
import com.example.backend.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService users;

    public UserController(UserService users) {
        this.users = users;
    }

    // Create user (admin should call)
    @PostMapping
    public User createUser(@RequestBody User u){
        return users.createUser(u);
    }

    @GetMapping
    public List<User> listUsers(){
        return users.findAll();
    }

    @GetMapping("/id/{id}")
    public Optional<User> getUser(@PathVariable Long id){
        return users.findById(id);
    }

    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User u){
        return users.updateUser(id, u);
    }

    @DeleteMapping("/{id}")
    public Map<String,String> deleteUser(@PathVariable Long id){
        users.deleteUser(id);
        return Map.of("status","ok");
    }
}
