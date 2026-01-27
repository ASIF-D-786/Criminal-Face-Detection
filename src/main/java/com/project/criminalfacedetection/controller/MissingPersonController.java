package com.project.criminalfacedetection.controller;

import com.project.criminalfacedetection.model.MissingPerson;
import com.project.criminalfacedetection.repository.MissingPersonRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/missing-persons")
public class MissingPersonController {

    @Autowired
    private MissingPersonRepository missingPersonRepository;

    // ================= ADD MISSING PERSON =================
    @PostMapping
    public ResponseEntity<MissingPerson> addMissingPerson(
            @RequestBody MissingPerson missingPerson
    ) {
        MissingPerson saved = missingPersonRepository.save(missingPerson);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // ================= GET ALL MISSING PERSONS =================
    @GetMapping
    public ResponseEntity<List<MissingPerson>> getAllMissingPersons() {
        return ResponseEntity.ok(missingPersonRepository.findAll());
    }

    // ================= GET MISSING PERSON BY ID =================
    @GetMapping("/{id}")
    public ResponseEntity<MissingPerson> getMissingPersonById(
            @PathVariable Long id
    ) {
        MissingPerson person = missingPersonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Missing person not found"));
        return ResponseEntity.ok(person);
    }

    // ================= DELETE MISSING PERSON =================
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMissingPerson(@PathVariable Long id) {
        missingPersonRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
