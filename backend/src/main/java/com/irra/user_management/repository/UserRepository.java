package com.irra.user_management.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.irra.user_management.entity.User;

public interface UserRepository
        extends JpaRepository<User, Long> {
            boolean existsByEmail(String email);
            boolean existsByPhoneNumber(String phoneNumber);
}