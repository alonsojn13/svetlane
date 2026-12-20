package com.example.demo.features.social.message;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.features.social.chat.Chat;

public interface MessageRepository extends JpaRepository<Message, Long> {

    List<Message> findAllByChatOrderByCreatedAtAsc(Chat chat);
}