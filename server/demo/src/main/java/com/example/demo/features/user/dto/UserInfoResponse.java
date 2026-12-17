package com.example.demo.features.user.dto;

import java.time.Instant;

public record UserInfoResponse(
String name,
    String lastname,
    String avatarUrl,
    String biography,
    Instant createdAt

) {
    
    
}
