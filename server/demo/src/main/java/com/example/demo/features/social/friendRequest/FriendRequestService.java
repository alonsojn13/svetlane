package com.example.demo.features.social.friendRequest;

import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.example.demo.features.social.friendRequest.dto.FriendRequestsResponse;
import com.example.demo.features.social.friendRequest.mapper.FriendRequestsMapper;
import com.example.demo.features.social.user.User;
import com.example.demo.features.social.user.UserRepository;
import com.example.demo.shared.ApiException;

@Service
public class FriendRequestService {

    private UserRepository userRepository;

    private final FriendRequestRepository friendRequestRepository;
    private final FriendRequestsMapper friendRequestsMapper;

    FriendRequestService(FriendRequestRepository friendRequestRepository, UserRepository userRepository,
            FriendRequestsMapper friendRequestsMapper) {
        this.friendRequestRepository = friendRequestRepository;
        this.userRepository = userRepository;
        this.friendRequestsMapper = friendRequestsMapper;

    }

    public List<FriendRequestsResponse> getFriendRequestsSent(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        List<FriendRequest> friendRequests = friendRequestRepository.findAllBySenderId(user);

        List<FriendRequestsResponse> refinedFriendRequests = new ArrayList<>();

        for (int i = 0; i < friendRequests.size(); i++) {

            FriendRequestsResponse frr = friendRequestsMapper.toResponseSender(
                   friendRequests.get(i)
            );

            refinedFriendRequests.add(frr);

        }

        return refinedFriendRequests;

    }


     public List<FriendRequestsResponse> getFriendRequestsReceived(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        List<FriendRequest> friendRequests = friendRequestRepository.findAllByReceiverId(user);

        List<FriendRequestsResponse> refinedFriendRequests = new ArrayList<>();

        for (int i = 0; i < friendRequests.size(); i++) {

            FriendRequestsResponse frr = friendRequestsMapper.toResponseReceiver(
                   friendRequests.get(i)
            );

            refinedFriendRequests.add(frr);

        }

        return refinedFriendRequests;

    }


    public void sendFriendRequest(Long userIdSender, Long userIdReceiver) {

        User userSender = userRepository.findById(userIdSender)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        User userReceiver = userRepository.findById(userIdReceiver)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        FriendRequest fr = new FriendRequest(userSender, userReceiver);
        friendRequestRepository.save(fr);
    }

}
