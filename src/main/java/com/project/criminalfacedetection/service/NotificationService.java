package com.project.criminalfacedetection.service;

import com.project.criminalfacedetection.model.Notification;
import com.project.criminalfacedetection.repository.NotificationRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    public void createNotification(
            String username,
            String role,
            String message
    ) {
        Notification notification = new Notification();
        notification.setUsername(username);
        notification.setRole(role);
        notification.setMessage(message);
        notification.setCreatedAt(LocalDateTime.now());
        notification.setRead(false);

        notificationRepository.save(notification);
    }

    public List<Notification> getUserNotifications(String username) {
        return notificationRepository
                .findByUsernameOrderByCreatedAtDesc(username);
    }
}