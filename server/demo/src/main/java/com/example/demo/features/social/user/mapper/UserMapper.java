package com.example.demo.features.social.user.mapper;

import org.springframework.stereotype.Component;

import com.example.demo.features.social.user.User;
import com.example.demo.features.social.user.dto.UserInfoResponse;


// Converts a raw user from DB to one correct to the client
@Component 
public class UserMapper {

    public UserInfoResponse toResponse(User user) {
        return new UserInfoResponse(
                user.getId(),
                user.getName(),
                user.getLastname(),
                user.getUsername(),
                user.getBiography(),
                user.getAvatarUrl(),
                user.getCreatedAt());

    }

}
