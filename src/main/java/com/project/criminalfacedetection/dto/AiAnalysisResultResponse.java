package com.project.criminalfacedetection.dto;

import java.time.LocalDateTime;

public class AiAnalysisResultResponse {

    private Long id;
    private Long complaintId;
    private String detectedName;
    private Double confidence;
    private String mediaType;
    private Integer facesDetected;
    private LocalDateTime analyzedAt;

    // ===== GETTERS & SETTERS =====

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getComplaintId() {
        return complaintId;
    }

    public void setComplaintId(Long complaintId) {
        this.complaintId = complaintId;
    }

    public String getDetectedName() {
        return detectedName;
    }

    public void setDetectedName(String detectedName) {
        this.detectedName = detectedName;
    }

    public Double getConfidence() {
        return confidence;
    }

    public void setConfidence(Double confidence) {
        this.confidence = confidence;
    }

    public String getMediaType() {
        return mediaType;
    }

    public void setMediaType(String mediaType) {
        this.mediaType = mediaType;
    }

    public Integer getFacesDetected() {
        return facesDetected;
    }

    public void setFacesDetected(Integer facesDetected) {
        this.facesDetected = facesDetected;
    }

    public LocalDateTime getAnalyzedAt() {
        return analyzedAt;
    }

    public void setAnalyzedAt(LocalDateTime analyzedAt) {
        this.analyzedAt = analyzedAt;
    }
}
