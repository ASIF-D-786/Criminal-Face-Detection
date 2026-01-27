package com.project.criminalfacedetection.repository;

import com.project.criminalfacedetection.model.AiAnalysisResult;
import com.project.criminalfacedetection.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AiAnalysisResultRepository
        extends JpaRepository<AiAnalysisResult, Long> {

    // 🔍 Get all AI results for a complaint
    List<AiAnalysisResult> findByComplaint(Complaint complaint);
}
