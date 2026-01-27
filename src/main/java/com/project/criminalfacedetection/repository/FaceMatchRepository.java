package com.project.criminalfacedetection.repository;

import com.project.criminalfacedetection.model.FaceMatch;
import com.project.criminalfacedetection.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FaceMatchRepository extends JpaRepository<FaceMatch, Long> {

    List<FaceMatch> findByComplaint(Complaint complaint);
}
