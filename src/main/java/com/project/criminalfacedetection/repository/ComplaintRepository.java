package com.project.criminalfacedetection.repository;

import com.project.criminalfacedetection.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    // Get complaints submitted by a specific user
    List<Complaint> findByUsername(String username);
}
