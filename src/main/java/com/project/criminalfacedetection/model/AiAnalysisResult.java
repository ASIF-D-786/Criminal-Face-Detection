package com.project.criminalfacedetection.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "ai_analysis_results")
public class AiAnalysisResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🔗 Link to Complaint
    @ManyToOne
    @JoinColumn(name = "complaint_id", nullable = false)
    private Complaint complaint;

    private String detectedName;      // person1 / Unknown
    private Double confidence;         // 77.3

    private String mediaType;          // IMAGE / VIDEO
    private Integer facesDetected;     // total faces

    private LocalDateTime analyzedAt;

    @PrePersist
    public void onCreate() {
        this.analyzedAt = LocalDateTime.now();
    }

    // ===== GETTERS & SETTERS =====

    public Long getId() {
        return id;
    }

    public Complaint getComplaint() {
        return complaint;
    }

    public void setComplaint(Complaint complaint) {
        this.complaint = complaint;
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
}
