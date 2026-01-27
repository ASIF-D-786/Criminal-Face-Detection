package com.project.criminalfacedetection.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RoleTestController {

    @GetMapping("/api/admin")
    public String adminAccess() {
        return "ADMIN access granted";
    }

    @GetMapping("/api/police")
    public String policeAccess() {
        return "POLICE access granted";
    }

    @GetMapping("/api/officer")
    public String officerAccess() {
        return "OFFICER access granted";
    }
}
