package com.example.demo.features.social.friendRequest.mapper;

import org.springframework.stereotype.Component;

import com.example.demo.features.social.friendRequest.FriendRequest;
import com.example.demo.features.social.friendRequest.dto.FriendRequestsResponse;
import com.example.demo.features.social.user.User;
import com.example.demo.features.social.user.dto.UserInfoResponse;
import com.example.demo.features.social.user.mapper.UserMapper;

@Component
public class FriendRequestsMapper {

        // Reuse usermapper because we want to show refined user data.
        private final UserMapper userMapper;

        public FriendRequestsMapper(UserMapper userMapper) {
                this.userMapper = userMapper;
        }

        public FriendRequestsResponse toResponseSender(FriendRequest fr) {

                return new FriendRequestsResponse(
                                fr.getId(),
                                userMapper.toResponse(fr.getReceiverId()),
                                fr.getCreatedAt());
        }

        public FriendRequestsResponse toResponseReceiver(FriendRequest fr) {

                return new FriendRequestsResponse(
                                fr.getId(),
                                userMapper.toResponse(fr.getSenderId()),
                                fr.getCreatedAt());
        }

}
