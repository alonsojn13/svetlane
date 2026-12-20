package com.example.demo.features.social.chat;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.example.demo.features.social.message.Message;
import com.example.demo.features.social.message.MessageRepository;
import com.example.demo.features.social.message.dto.MessageResponse;
import com.example.demo.features.social.user.User;
import com.example.demo.features.social.user.UserRepository;
import com.example.demo.shared.ApiException;

import jakarta.transaction.Transactional;

@Service
public class ChatService {

        private final ChatRepository chatRepository;
        private final MessageRepository messageRepository;
        private final UserRepository userRepository;

        public ChatService(
                        ChatRepository chatRepository,
                        MessageRepository messageRepository,
                        UserRepository userRepository) {

                this.chatRepository = chatRepository;
                this.messageRepository = messageRepository;
                this.userRepository = userRepository;
        }

        @Transactional
        public Chat createOrGetChat(Long currentUserId, Long otherUserId) {

                User currentUser = getUser(currentUserId);
                User otherUser = getUser(otherUserId);

                if (currentUserId.equals(otherUserId)) {
                        throw new ApiException(
                                        HttpStatus.BAD_REQUEST,
                                        "You cannot chat with yourself");
                }

                User firstUser;
                User secondUser;

                if (currentUserId < otherUserId) {
                        firstUser = currentUser;
                        secondUser = otherUser;
                } else {
                        firstUser = otherUser;
                        secondUser = currentUser;
                }

                Optional<Chat> existingChat = chatRepository.findByUser1AndUser2(
                                firstUser,
                                secondUser);

                if (existingChat.isPresent()) {
                        return existingChat.get();
                }

                Chat newChat = new Chat(firstUser, secondUser);

                return chatRepository.save(newChat);
        }

        public List<MessageResponse> getMessages(
                        Long chatId,
                        Long currentUserId) {

                Chat chat = getChat(chatId);
                checkUserBelongsToChat(chat, currentUserId);

                List<Message> messages = messageRepository.findAllByChatOrderByCreatedAtAsc(chat);

                List<MessageResponse> response = new ArrayList<>();

                for (Message message : messages) {
                        response.add(
                                        new MessageResponse(
                                                        message.getId(),
                                                        message.getSender().getId(),
                                                        message.getContent(),
                                                        message.getCreatedAt()));
                }

                return response;
        }

        public void sendMessage(
                        Long chatId,
                        Long currentUserId,
                        String content) {

                Chat chat = getChat(chatId);
                checkUserBelongsToChat(chat, currentUserId);

                User sender = getUser(currentUserId);

                Message message = new Message(
                                chat,
                                sender,
                                content);

                messageRepository.save(message);
        }

        private User getUser(Long userId) {
                return userRepository.findById(userId)
                                .orElseThrow(() -> new ApiException(
                                                HttpStatus.NOT_FOUND,
                                                "User not found"));
        }

        private Chat getChat(Long chatId) {
                return chatRepository.findById(chatId)
                                .orElseThrow(() -> new ApiException(
                                                HttpStatus.NOT_FOUND,
                                                "Chat not found"));
        }

        private void checkUserBelongsToChat(
                        Chat chat,
                        Long userId) {

                boolean belongs = chat.getUser1().getId().equals(userId)
                                || chat.getUser2().getId().equals(userId);

                if (!belongs) {
                        throw new ApiException(
                                        HttpStatus.FORBIDDEN,
                                        "You are not part of this chat");
                }
        }
}