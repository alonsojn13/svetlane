package com.example.demo.features.social.friendRequest;

import org.springframework.web.bind.annotation.DeleteMapping;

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

    @GetMapping("/sent")
    public ResponseEntity<?> getFriendRequestsSent(Authentication authentication) {
        Long userId = currentUserId(authentication);

        return ResponseEntity
                .status(201)
                .body(friendRequestService.getFriendRequestsSent(userId));
    }

    @GetMapping("/received")
    public ResponseEntity<?> getFriendRequestsReceived(Authentication authentication) {
        Long userId = currentUserId(authentication);

        return ResponseEntity
                .status(201)
                .body(friendRequestService.getFriendRequestsReceived(userId));
    }

    @PostMapping("/{userIdReceiver}")
    public ResponseEntity<?> sendFriendRequest(
            Authentication authentication,
            @PathVariable Long userIdReceiver) {
        Long userIdSender = currentUserId(authentication);

        friendRequestService.sendFriendRequest(userIdSender, userIdReceiver);
        return ResponseEntity.status(201).build();
    }

    @PostMapping("/{requestId}/accept")
    public ResponseEntity<Void> acceptFriendRequest(
            Authentication authentication,
            @PathVariable Long requestId) {

        Long receiverId = currentUserId(authentication);

        friendRequestService.acceptFriendRequest(requestId, receiverId);

        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{requestId}")
    public ResponseEntity<Void> deleteFriendRequest(
            Authentication authentication,
            @PathVariable Long requestId) {

        Long receiverId = currentUserId(authentication);

        friendRequestService.deleteFriendRequest(requestId, receiverId);

        return ResponseEntity.noContent().build();
    }

    // Automatically get ID.
    private Long currentUserId(Authentication authentication) {
        return Long.valueOf(authentication.getName());
    }
}
