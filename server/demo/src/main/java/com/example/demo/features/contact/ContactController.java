package com.example.demo.features.contact;

import com.example.demo.features.contact.dto.ContactSearchRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/contacts")
public class ContactController {

    @GetMapping
    public ResponseEntity<?> getContacts(
            @Valid @RequestBody ContactSearchRequest request
    ) {
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{userId}/block")
    public ResponseEntity<?> blockUser(
            @PathVariable Long userId
    ) {
        return ResponseEntity.status(201).build();
    }

    @DeleteMapping("/{userId}/block")
    public ResponseEntity<?> unblockUser(
            @PathVariable Long userId
    ) {
        return ResponseEntity.noContent().build();
    }
}