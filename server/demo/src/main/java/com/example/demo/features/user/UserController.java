package com.example.demo.features.user;

import com.example.demo.features.user.dto.DeleteAccountRequest;
import com.example.demo.features.user.dto.UpdateProfileRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/users")
public class UserController {

        private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }


    @GetMapping("/{userId}")
    public ResponseEntity<?> getUser(
            @PathVariable Long userId
    ) {
        return ResponseEntity.ok(userService.findById(userId));
    }

    @PatchMapping("/me")
    public ResponseEntity<?> updateProfile(
            Authentication authentication, @Valid @RequestBody UpdateProfileRequest request
    ) {
        Long userId = currentUserId(authentication);
        return ResponseEntity.ok(userService.updateProfile(userId,request));
    }

    @DeleteMapping("/me")
    public ResponseEntity<Void> deleteAccount(
            Authentication authentication, @Valid @RequestBody DeleteAccountRequest request
    ) {



        Long userId = currentUserId(authentication);
        
        userService.deleteAccount(userId, request.password());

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


    // Automatically get ID.
    private Long currentUserId(Authentication authentication){
        return Long.valueOf(authentication.getName());
    }
}