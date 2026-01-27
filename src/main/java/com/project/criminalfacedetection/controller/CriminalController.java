package com.project.criminalfacedetection.controller;

import com.project.criminalfacedetection.model.Criminal;
import com.project.criminalfacedetection.repository.CriminalRepository;
import com.project.criminalfacedetection.utils.FileStorageUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/criminals")
public class CriminalController {

    @Autowired
    private CriminalRepository criminalRepository;

    // ================= ADD CRIMINAL =================
    @PostMapping
    public ResponseEntity<Criminal> addCriminal(@RequestBody Criminal criminal) {
        Criminal saved = criminalRepository.save(criminal);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // ================= GET ALL CRIMINALS =================
    @GetMapping
    public ResponseEntity<List<Criminal>> getAllCriminals() {
        return ResponseEntity.ok(criminalRepository.findAll());
    }

    // ================= GET CRIMINAL BY ID =================
    @GetMapping("/{id}")
    public ResponseEntity<Criminal> getCriminalById(@PathVariable Long id) {
        Criminal criminal = criminalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Criminal not found"));
        return ResponseEntity.ok(criminal);
    }

    // ================= DELETE CRIMINAL =================
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCriminal(@PathVariable Long id) {
        criminalRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ================= UPLOAD CRIMINAL FACE IMAGE =================
    @PostMapping(
            value = "/{id}/face-image",
            consumes = "multipart/form-data"
    )
    public ResponseEntity<?> uploadCriminalFaceImage(
            @PathVariable Long id,
            @RequestParam("image") MultipartFile image
    ) {
        try {
            System.out.println(">>> CRIMINAL FACE IMAGE ENDPOINT HIT");

            Criminal criminal = criminalRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Criminal not found"));

            // ✅ PASS ONLY SUB-FOLDER NAME
            String imagePath = FileStorageUtil.saveCriminalImage(image);

            criminal.setFaceImagePath(imagePath);
            criminalRepository.save(criminal);

            return ResponseEntity.ok(criminal);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to upload criminal face image");
        }
    }
}
