package com.example.demo.features.social.friendRequest;

import org.springframework.stereotype.Service;

@Service
public class FriendRequestService {


    private final FriendRequestRepository friendRequestRepository;

    FriendRequestService(FriendRequestRepository friendRequestRepository) {
        this.friendRequestRepository = friendRequestRepository;
    }

    public void sendFriendRequest(Long userIdSender, Long userIdReceiver) {

        FriendRequest fr = new FriendRequest(userIdSender, userIdReceiver);

        friendRequestRepository.save(fr);
    }

    public void getFriendRequests(Long userId) {

        

        friendRequestRepository.findAllBySenderId(userId);
    }

}
