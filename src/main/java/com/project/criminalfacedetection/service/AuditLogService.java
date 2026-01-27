package com.project.criminalfacedetection.service;

import com.project.criminalfacedetection.model.AuditLog;
import com.project.criminalfacedetection.repository.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AuditLogService {

    @Autowired
    private AuditLogRepository auditLogRepository;

    // ================= BASIC LOGGER =================
    public void log(
            String username,
            String role,
            String action,
            String description
    ) {
        AuditLog auditLog = new AuditLog();

        auditLog.setUsername(username != null ? username : "SYSTEM");
        auditLog.setRole(role != null ? role.replace("ROLE_", "") : "UNKNOWN");
        auditLog.setAction(action);
        auditLog.setDescription(description);
        auditLog.setCreatedAt(LocalDateTime.now());

        auditLogRepository.save(auditLog);
    }

    // ================= ENTITY-BASED LOGGER =================
    public void log(
            String action,
            String username,
            String entityType,
            Long entityId
    ) {
        log(
                username,
                "USER",
                action,
                entityType + " ID: " + entityId
        );
    }
}
