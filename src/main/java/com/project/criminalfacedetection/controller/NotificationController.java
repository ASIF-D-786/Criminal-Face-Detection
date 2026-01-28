package com.project.criminalfacedetection.controller;

import com.project.criminalfacedetection.model.Notification;
import com.project.criminalfacedetection.service.NotificationService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "http://localhost:5173")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    public List<Notification> getMyNotifications(Authentication auth) {
        return notificationService.getUserNotifications(auth.getName());
    }
}