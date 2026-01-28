package com.project.criminalfacedetection.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/test")
@CrossOrigin(origins = "http://localhost:5173")
public class TestController {

    // ✅ PUBLIC endpoint for React testing
    @GetMapping
    public String test() {
        return "Backend connected successfully!";
    }

    // 🔒 Existing protected endpoint (keep it)
    @GetMapping("/protected")
    public String protectedApi() {
        return "JWT access granted!";
    }
}