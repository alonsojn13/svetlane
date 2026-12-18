package com.example.demo.features.social.friendRequest;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.features.social.friendRequest.dto.FriendRequestsResponse;

@RestController
@RequestMapping("/api/v1/friend-requests")
public class FriendRequestController {

    private final FriendRequestService friendRequestService;

    public FriendRequestController(FriendRequestService friendRequestService) {
        this.friendRequestService = friendRequestService;
    }

    @GetMapping
    public ResponseEntity<?> getFriendRequests(Authentication authentication) {
        Long userId = currentUserId(authentication);

        return ResponseEntity
                .status(201)
                .body(friendRequestService.getFriendRequests(userId));
    }

    @PostMapping("/{userIdReceiver}")
    public ResponseEntity<?> sendFriendRequest(
            Authentication authentication,
            @PathVariable Long userIdReceiver) {
        Long userIdSender = currentUserId(authentication);

        friendRequestService.sendFriendRequest(userIdSender, userIdReceiver);
        return ResponseEntity.status(201).build();
    }

    // Automatically get ID.
    private Long currentUserId(Authentication authentication) {
        return Long.valueOf(authentication.getName());
    }
}
