package com.example.backend.controller;

import com.example.backend.model.User;
import com.example.backend.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService){
        this.userService = userService;
    }

    // ===================== LOGIN =====================
    @PostMapping("/login")
    public Map<String,Object> login(@RequestBody Map<String,String> body){

        String email = body.get("email");
        String password = body.get("password");

        Map<String,Object> resp = new HashMap<>();

        var opt = userService.findByEmail(email);
        if(opt.isEmpty()){
            resp.put("status","error");
            resp.put("message","User not found");
            return resp;
        }

        User user = opt.get();

        if(!userService.checkPassword(user, password)){
            resp.put("status","error");
            resp.put("message","Invalid credentials");
            return resp;
        }

        resp.put("status","success");
        resp.put("email", user.getEmail());
        resp.put("role", user.getRole());
        resp.put("name", user.getName());
        resp.put("id", user.getId());

        return resp;
    }

    // ===================== SIGNUP (STUDENT ONLY) =====================
    @PostMapping("/signup")
    public Map<String, Object> signup(@RequestBody User user) {

        Map<String, Object> resp = new HashMap<>();

        String email = user.getEmail().toLowerCase();

        // ❌ BLOCK ADMIN SIGNUP
        if (email.contains("admin")) {
            resp.put("status", "error");
            resp.put("message", "Admin cannot sign up.");
            return resp;
        }

        // ❌ BLOCK MENTOR SIGNUP
        if (email.contains("mentor")) {
            resp.put("status", "error");
            resp.put("message", "Mentor cannot sign up.");
            return resp;
        }

        // ❌ DUPLICATE EMAIL CHECK
        if (userService.findByEmail(email).isPresent()) {
            resp.put("status", "error");
            resp.put("message", "Email already registered.");
            return resp;
        }

        // 🔒 FORCE STUDENT ROLE
        user.setRole("student");
        user.setEmail(email);

        // ✅ FIXED LINE (PASSWORD HASHED INTERNALLY)
        User savedUser = userService.createUser(user);

        // ✅ AUTO LOGIN RESPONSE
        resp.put("status", "success");
        resp.put("email", savedUser.getEmail());
        resp.put("role", savedUser.getRole());
        resp.put("name", savedUser.getName());
        resp.put("id", savedUser.getId());

        return resp;
    }
}
