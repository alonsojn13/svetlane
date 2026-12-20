package com.example.demo.features.social.message.dto;

import java.time.Instant;

public record MessageResponse(
        Long id,
        Long senderId,
        String content,
        Instant createdAt
) {
}