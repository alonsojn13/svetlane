package com.example.demo.features.post.dto;

import java.time.Instant;

import com.example.demo.features.social.user.dto.UserInfoResponse;

public record PostResponse(

    UserInfoResponse user,
    String title,
    String content,
    String photoURL,
    Instant createdAt

){

}