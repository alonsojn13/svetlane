package com.example.demo.features.user.mapper;

import org.springframework.stereotype.Component;

import com.example.demo.features.user.User;
import com.example.demo.features.user.dto.UserInfoResponse;


// Converts a raw user from DB to one correct to the client
@Component 
public class UserMapper {

    public UserInfoResponse toResponse(User user) {
        return new UserInfoResponse(
                user.getName(),
                user.getLastname(),
                user.getBiography(),
                user.getAvatarUrl(),
                user.getCreatedAt());

    }

}
