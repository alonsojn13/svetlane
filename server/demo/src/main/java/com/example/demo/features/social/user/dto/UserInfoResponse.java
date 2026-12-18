package com.example.demo.features.social.user.dto;

import java.time.Instant;

public record UserInfoResponse(
        Long id,
        String name,
        String lastname,
        String username,
        String biography,
        String avatarUrl,
        Instant createdAt

) {

}
