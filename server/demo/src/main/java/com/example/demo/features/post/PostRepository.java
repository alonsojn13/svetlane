package com.example.demo.features.post;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.features.social.user.User;

public interface PostRepository extends JpaRepository<Post, Long> {

    Optional<Post> findFirstByUserOrderByCreatedAtDesc(User user);
}