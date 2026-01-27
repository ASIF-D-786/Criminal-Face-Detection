package com.project.criminalfacedetection.repository;

import com.project.criminalfacedetection.model.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {
}
