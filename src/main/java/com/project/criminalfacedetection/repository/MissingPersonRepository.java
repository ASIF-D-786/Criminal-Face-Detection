package com.project.criminalfacedetection.repository;

import com.project.criminalfacedetection.model.MissingPerson;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MissingPersonRepository extends JpaRepository<MissingPerson, Long> {
}
