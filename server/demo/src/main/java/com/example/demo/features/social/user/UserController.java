package com.example.demo.features.social.user;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.example.demo.features.social.user.dto.DeleteAccountRequest;
import com.example.demo.features.social.user.dto.UpdateProfileRequest;
import com.example.demo.features.social.user.mapper.UserMapper;


@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    private final UserMapper userMapper;
    private final UserService userService;

    public UserController(UserService userService, UserMapper userMapper) {
        this.userService = userService;
        this.userMapper = userMapper;
    }

    @GetMapping("/{userId}")
    public ResponseEntity<?> getUser(
            @PathVariable Long userId) {
        return ResponseEntity.ok(userMapper.toResponse(userService.findById(userId)));
    }

    @PatchMapping("/me")
    public ResponseEntity<?> updateProfile(
            Authentication authentication, @Valid @RequestBody UpdateProfileRequest request) {
        Long userId = currentUserId(authentication);
        return ResponseEntity.ok(userService.updateProfile(userId, request));
    }

    @DeleteMapping("/me")
    public ResponseEntity<Void> deleteAccount(
            Authentication authentication, @Valid @RequestBody DeleteAccountRequest request) {

        Long userId = currentUserId(authentication);

        userService.deleteAccount(userId, request.password());

        return ResponseEntity.noContent().build();
    }

 
    

    @DeleteMapping("/friend-request/{userId}")
    public ResponseEntity<Void> cancelFriendRequest(
            @PathVariable Long userId) {
        return ResponseEntity.noContent().build();
    }

    // Automatically get ID.
    private Long currentUserId(Authentication authentication) {
        return Long.valueOf(authentication.getName());
    }
}