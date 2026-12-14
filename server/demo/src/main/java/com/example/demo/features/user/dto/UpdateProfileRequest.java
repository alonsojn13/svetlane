package com.example.demo.features.user.dto;

import jakarta.validation.constraints.Size;

public record UpdateProfileRequest(
        @Size(max = 100)
        String biography,

        @Size(max = 500)
        String avatarUrl
) {
}