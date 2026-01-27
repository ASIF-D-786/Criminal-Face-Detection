package com.project.criminalfacedetection.service;

import com.project.criminalfacedetection.model.*;
import com.project.criminalfacedetection.repository.*;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FaceMatchService {

    private final CriminalRepository criminalRepository;
    private final FaceMatchRepository faceMatchRepository;

    public FaceMatchService(
            CriminalRepository criminalRepository,
            FaceMatchRepository faceMatchRepository
    ) {
        this.criminalRepository = criminalRepository;
        this.faceMatchRepository = faceMatchRepository;
    }

    public void matchAndSave(
            Complaint complaint,
            String detectedName,
            double confidence
    ) {

        // Threshold (adjust later)
        if (confidence < 60) return;

        List<Criminal> criminals = criminalRepository.findAll();

        for (Criminal criminal : criminals) {

            if (criminal.getFaceImagePath() == null) continue;

            // SIMPLE NAME MATCH (for now)
            if (criminal.getName().equalsIgnoreCase(detectedName)) {

                FaceMatch match = new FaceMatch();
                match.setComplaint(complaint);
                match.setCriminal(criminal);
                match.setConfidence(confidence);

                faceMatchRepository.save(match);

                System.out.println(
                        "✅ FACE MATCH SAVED → Criminal: "
                                + criminal.getName()
                                + " | Confidence: "
                                + confidence
                );
            }
        }
    }
}
