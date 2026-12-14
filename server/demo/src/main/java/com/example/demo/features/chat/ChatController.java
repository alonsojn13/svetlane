package com.example.demo.features.chat;

import com.example.demo.features.chat.dto.ChatSearchRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/chat")
public class ChatController {

    @GetMapping
    public ResponseEntity<?> getChats(
            @Valid ChatSearchRequest request
    ) {
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{chatId}")
    public ResponseEntity<?> getChatMessages(
            @PathVariable Long chatId
    ) {
        return ResponseEntity.ok().build();
    }
}