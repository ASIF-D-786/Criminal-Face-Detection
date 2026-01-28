package com.project.criminalfacedetection.repository;

import com.project.criminalfacedetection.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // 🔍 Find user by username (used in login & JWT)
    User findByUsername(String username);

    // ✅ REQUIRED for register validation
    boolean existsByUsername(String username);
}