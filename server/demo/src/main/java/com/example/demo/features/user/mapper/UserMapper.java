package com.example.demo.user.mapper;

import org.springframework.stereotype.Component;

import com.example.demo.user.User;
import com.example.demo.user.dto.UserResponse;

@Component 
public class UserMapper {

    public UserResponse toResponse(User user) {
        return new UserResponse(
                user.getId(),
                user.getName(),
                user.getLastname(),
                user.getBiography(),
                user.getEmail(),
                user.getRole(),
                user.getAvatarUrl(),
                user.getCreatedAt(),
                user.getUpdatedAt(),
                user.getLastLoginAt());

    }

}
