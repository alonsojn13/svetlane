package com.example.demo.features.social.chat
;

import java.util.List;

import com.example.demo.features.social.message.dto.SendMessageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/chat")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping("/{userId}")
    public ResponseEntity<Long> createOrGetChat(
            Authentication authentication,
            @PathVariable Long userId) {

        Long currentUserId =
                Long.valueOf(authentication.getName());

        Chat chat = chatService.createOrGetChat(
                currentUserId,
                userId
        );

        return ResponseEntity.ok(chat.getId());
    }

    @GetMapping("/{chatId}")
    public ResponseEntity<?> getMessages(
            Authentication authentication,
            @PathVariable Long chatId) {

        Long currentUserId =
                Long.valueOf(authentication.getName());

        return ResponseEntity.ok(
                chatService.getMessages(chatId, currentUserId)
        );
    }

    @PostMapping("/{chatId}/messages")
    public ResponseEntity<Void> sendMessage(
            Authentication authentication,
            @PathVariable Long chatId,
            @RequestBody SendMessageRequest request) {

        Long currentUserId =
                Long.valueOf(authentication.getName());

        chatService.sendMessage(
                chatId,
                currentUserId,
                request.content()
        );

        return ResponseEntity.noContent().build();
    }
}