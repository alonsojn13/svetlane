package com.example.demo.features.auth;

import com.example.demo.features.auth.dto.LoginRequest;
import com.example.demo.features.auth.dto.LogoutRequest;
import com.example.demo.features.auth.dto.RefreshTokenRequest;
import com.example.demo.features.auth.dto.RegisterRequest;
import com.example.demo.features.social.user.User;
import com.example.demo.features.social.user.UserService;

import jakarta.validation.Valid;

import java.time.OffsetDateTime;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/health")
    public ResponseEntity<?> health() {
        return ResponseEntity.ok(
                Map.of(
                        "status", "Svetlane now is active.",
                        "service", "backend-api",
                        "timestamp", OffsetDateTime.now()));
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @Valid @RequestBody RegisterRequest request) {
        User user = userService.register(request);

        System.out.println("i'm executed");

        return ResponseEntity.status(201).build();
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @Valid @RequestBody LoginRequest request) {
        String token = userService.login(request);

        return ResponseEntity.ok(
                Map.of("token", token));
    }

    /*
     * @PostMapping("/refresh")
     * public ResponseEntity<?> refresh(
     * 
     * @Valid @RequestBody RefreshTokenRequest request
     * ) {
     * return ResponseEntity.ok().build();
     * }
     * 
     */

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(
            @Valid @RequestBody LogoutRequest request) {
        return ResponseEntity.noContent().build();
    }
}