package com.project.criminalfacedetection.controller;

import com.project.criminalfacedetection.dto.ComplaintRequest;
import com.project.criminalfacedetection.dto.ComplaintResponse;
import com.project.criminalfacedetection.dto.FaceRecognitionResponse;
import com.project.criminalfacedetection.model.AiAnalysisResult;
import com.project.criminalfacedetection.model.Complaint;
import com.project.criminalfacedetection.repository.AiAnalysisResultRepository;
import com.project.criminalfacedetection.repository.ComplaintRepository;
import com.project.criminalfacedetection.service.AuditLogService;
import com.project.criminalfacedetection.service.FaceRecognitionService;
import com.project.criminalfacedetection.utils.FileStorageUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    @Autowired
    private ComplaintRepository complaintRepository;

    @Autowired
    private FaceRecognitionService faceRecognitionService;

    @Autowired
    private AuditLogService auditLogService;

    @Autowired
    private AiAnalysisResultRepository aiAnalysisResultRepository;

    // ================= USER: SUBMIT COMPLAINT (TEXT ONLY) =================
    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ComplaintResponse> submitComplaint(
            @RequestBody ComplaintRequest request,
            Authentication authentication
    ) {
        Complaint complaint = new Complaint();
        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setStatus("OPEN");
        complaint.setUsername(authentication.getName());

        Complaint saved = complaintRepository.save(complaint);

        // 🔐 AUDIT LOG
        auditLogService.log(
                "CREATE_COMPLAINT",
                authentication.getName(),
                "COMPLAINT",
                saved.getId()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(mapToResponse(saved));
    }

    // ================= USER: SUBMIT COMPLAINT WITH MEDIA =================
    @PostMapping(
            value = "/with-media",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<ComplaintResponse> submitComplaintWithMedia(
            @RequestPart("title") String title,
            @RequestPart("description") String description,
            @RequestPart("media") MultipartFile media,
            Authentication authentication
    ) {
        try {
            String mediaPath;
            String mediaType;

            if (media.getContentType() != null && media.getContentType().startsWith("image")) {
                mediaPath = FileStorageUtil.saveImage(media);
                mediaType = "IMAGE";
            } else {
                mediaPath = FileStorageUtil.saveVideo(media);
                mediaType = "VIDEO";
            }

            Complaint complaint = new Complaint();
            complaint.setTitle(title);
            complaint.setDescription(description);
            complaint.setStatus("OPEN");
            complaint.setUsername(authentication.getName());
            complaint.setMediaPath(mediaPath);
            complaint.setMediaType(mediaType);

            Complaint savedComplaint = complaintRepository.save(complaint);

            // 🔐 AUDIT LOG
            auditLogService.log(
                    "CREATE_COMPLAINT_WITH_MEDIA",
                    authentication.getName(),
                    "COMPLAINT",
                    savedComplaint.getId()
            );

            // 🔐 AI ANALYSIS (FAIL-SAFE)
            try {
                FaceRecognitionResponse aiResponse =
                        faceRecognitionService.recognize(mediaPath);

                if (aiResponse != null && aiResponse.getResults() != null) {
                    for (FaceRecognitionResponse.Result r : aiResponse.getResults()) {
                        AiAnalysisResult result = new AiAnalysisResult();
                        result.setComplaint(savedComplaint);
                        result.setDetectedName(r.getName());
                        result.setConfidence(r.getConfidence());
                        result.setMediaType(mediaType);
                        result.setFacesDetected(aiResponse.getFaces_detected());
                        aiAnalysisResultRepository.save(result);
                    }
                }
            } catch (Exception aiEx) {
                System.out.println("⚠️ AI service failed: " + aiEx.getMessage());
            }

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(mapToResponse(savedComplaint));

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // ================= USER: UPLOAD VIDEO EVIDENCE =================
    @PostMapping(
            value = "/{id}/video",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<?> uploadComplaintVideo(
            @PathVariable Long id,
            @RequestParam("video") MultipartFile video,
            Authentication authentication
    ) {
        try {
            Complaint complaint = complaintRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Complaint not found"));

            String videoPath = FileStorageUtil.saveVideo(video);
            complaint.setMediaPath(videoPath);
            complaint.setMediaType("VIDEO");

            complaintRepository.save(complaint);

            // 🔐 AUDIT LOG
            auditLogService.log(
                    "UPLOAD_COMPLAINT_VIDEO",
                    authentication.getName(),
                    "COMPLAINT",
                    complaint.getId()
            );

            return ResponseEntity.ok(mapToResponse(complaint));

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to upload video");
        }
    }

    // ================= USER: VIEW OWN COMPLAINTS =================
    @GetMapping("/my")
    public ResponseEntity<List<ComplaintResponse>> getMyComplaints(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                complaintRepository.findByUsername(authentication.getName())
                        .stream()
                        .map(this::mapToResponse)
                        .collect(Collectors.toList())
        );
    }

    // ================= OFFICER: VIEW ALL COMPLAINTS =================
    @GetMapping
    public ResponseEntity<List<ComplaintResponse>> getAllComplaints() {
        return ResponseEntity.ok(
                complaintRepository.findAll()
                        .stream()
                        .map(this::mapToResponse)
                        .collect(Collectors.toList())
        );
    }

    // ================= OFFICER: UPDATE STATUS =================
    @PutMapping("/{id}/status")
    public ResponseEntity<ComplaintResponse> updateStatus(
            @PathVariable Long id,
            @RequestParam String status,
            Authentication authentication
    ) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));

        complaint.setStatus(status);
        Complaint updated = complaintRepository.save(complaint);

        // 🔐 AUDIT LOG
        auditLogService.log(
                "UPDATE_COMPLAINT_STATUS",
                authentication.getName(),
                "COMPLAINT",
                updated.getId()
        );

        return ResponseEntity.ok(mapToResponse(updated));
    }

    // ================= HELPER =================
    private ComplaintResponse mapToResponse(Complaint complaint) {
        ComplaintResponse response = new ComplaintResponse();
        response.setId(complaint.getId());
        response.setTitle(complaint.getTitle());
        response.setDescription(complaint.getDescription());
        response.setStatus(complaint.getStatus());
        response.setUsername(complaint.getUsername());
        response.setMediaPath(complaint.getMediaPath());
        response.setMediaType(complaint.getMediaType());
        return response;
    }
}
