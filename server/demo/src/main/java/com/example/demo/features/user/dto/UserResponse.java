package com.example.demo.user.dto;

import java.time.Instant;

public record UserResponse (
        Long id,
        String name,
        String lastname,
        String biography,
        String email,
        String role,
        String avatarUrl,
        Instant createdAt,
        Instant updatedAt,
        Instant lastLoginAt
) {}