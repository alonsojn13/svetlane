package com.example.demo.features.social.contact.dto;

import java.time.Instant;

public record ContactResponse (
            Long id,
        String name,
        String lastname,
        String username,
        String biography,
        String avatarUrl,
        Instant createdAt,
        String photoUrl

) {
    
}