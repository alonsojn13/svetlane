package com.example.demo.features.moderation;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/users")
public class UserBlockController {

    @PostMapping("/{userId}/block")
    public ResponseEntity<?> blockUser(
            @PathVariable Long userId
    ) {
        return ResponseEntity.status(201).build();
    }

    @DeleteMapping("/{userId}/block")
    public ResponseEntity<Void> unblockUser(
            @PathVariable Long userId
    ) {
        return ResponseEntity.noContent().build();
    }
}