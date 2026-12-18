package com.example.demo.features.social.friendRequest.dto;

import java.time.Instant;

import com.example.demo.features.social.user.User;
import com.example.demo.features.social.user.dto.UserInfoResponse;

public record FriendRequestsResponse(
    Long id,
    UserInfoResponse userSender,
    UserInfoResponse userReceiver,
    Instant createdAt
) {
    
}
