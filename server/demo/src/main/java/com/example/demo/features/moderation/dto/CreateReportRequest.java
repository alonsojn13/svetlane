package com.example.demo.features.moderation.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateReportRequest(
        @NotBlank
        String targetType,

        @NotBlank
        String targetId,

        @NotBlank
        @Size(max = 50)
        String reason,

        @Size(max = 1000)
        String description
) {
}