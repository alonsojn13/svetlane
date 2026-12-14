package com.example.demo.features.user;

import com.example.demo.features.user.dto.DeleteAccountRequest;
import com.example.demo.features.user.dto.UpdateProfileRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    @GetMapping("/{userId}")
    public ResponseEntity<?> getUser(
            @PathVariable Long userId
    ) {
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/me")
    public ResponseEntity<?> updateProfile(
            @Valid @RequestBody UpdateProfileRequest request
    ) {
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/me")
    public ResponseEntity<Void> deleteAccount(
            @Valid @RequestBody DeleteAccountRequest request
    ) {
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{userId}/friend-request")
    public ResponseEntity<?> sendFriendRequest(
            @PathVariable Long userId
    ) {
        return ResponseEntity.status(201).build();
    }

    @DeleteMapping("/{userId}/friend-request")
    public ResponseEntity<Void> cancelFriendRequest(
            @PathVariable Long userId
    ) {
        return ResponseEntity.noContent().build();
    }
}