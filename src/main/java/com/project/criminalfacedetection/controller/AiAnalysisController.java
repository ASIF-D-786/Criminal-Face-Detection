package com.project.criminalfacedetection.controller;

import com.project.criminalfacedetection.dto.AiAnalysisResultResponse;
import com.project.criminalfacedetection.model.AiAnalysisResult;
import com.project.criminalfacedetection.model.Complaint;
import com.project.criminalfacedetection.repository.AiAnalysisResultRepository;
import com.project.criminalfacedetection.repository.ComplaintRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/ai-results")
public class AiAnalysisController {

    @Autowired
    private AiAnalysisResultRepository aiAnalysisResultRepository;

    @Autowired
    private ComplaintRepository complaintRepository;

    // ================= OFFICER / ADMIN =================
    @GetMapping("/complaint/{complaintId}")
    public ResponseEntity<List<AiAnalysisResultResponse>> getResultsByComplaint(
            @PathVariable Long complaintId
    ) {
        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));

        List<AiAnalysisResult> results =
                aiAnalysisResultRepository.findByComplaint(complaint);

        List<AiAnalysisResultResponse> response = results.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    // ================= OFFICER / ADMIN =================
    @GetMapping
    public ResponseEntity<List<AiAnalysisResultResponse>> getAllResults() {

        List<AiAnalysisResultResponse> response =
                aiAnalysisResultRepository.findAll()
                        .stream()
                        .map(this::mapToResponse)
                        .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    private AiAnalysisResultResponse mapToResponse(AiAnalysisResult result) {
        AiAnalysisResultResponse response = new AiAnalysisResultResponse();
        response.setId(result.getId());
        response.setComplaintId(result.getComplaint().getId());
        response.setDetectedName(result.getDetectedName());
        response.setConfidence(result.getConfidence());
        response.setMediaType(result.getMediaType());
        response.setFacesDetected(result.getFacesDetected());
        response.setAnalyzedAt(result.getAnalyzedAt());
        return response;
    }
}
