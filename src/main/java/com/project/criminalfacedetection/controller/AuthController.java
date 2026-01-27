package com.project.criminalfacedetection.controller;

import com.project.criminalfacedetection.model.Role;
import com.project.criminalfacedetection.model.User;
import com.project.criminalfacedetection.repository.UserRepository;
import com.project.criminalfacedetection.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class    AuthController {
    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // ================= REGISTER =================
    @PostMapping("/register")
    public String register(@RequestBody User user) {

        if (user.getUsername() == null || user.getPassword() == null) {
            return "Username or password missing";
        }

        if (userRepository.findByUsername(user.getUsername()) != null) {
            return "Username already exists";
        }

        // Encrypt password
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        // Assign default role
        user.setRole(Role.OFFICER);

        userRepository.save(user);
        return "User registered successfully";
    }

    // ================= LOGIN =================
    @PostMapping("/login")
    public String login(@RequestBody User user) {

        User existingUser = userRepository.findByUsername(user.getUsername());

        if (existingUser == null) {
            return "User not found";
        }

        if (!passwordEncoder.matches(user.getPassword(), existingUser.getPassword())) {
            return "Invalid password";
        }

        return jwtUtil.generateToken(existingUser.getUsername());


    }
}
