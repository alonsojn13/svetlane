package com.example.demo.features.social.friendRequest;

import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.example.demo.features.social.contact.Contact;
import com.example.demo.features.social.contact.ContactRepository;
import com.example.demo.features.social.friendRequest.dto.FriendRequestsResponse;
import com.example.demo.features.social.friendRequest.mapper.FriendRequestsMapper;
import com.example.demo.features.social.user.User;
import com.example.demo.features.social.user.UserRepository;
import com.example.demo.shared.ApiException;

import jakarta.transaction.Transactional;

@Service
public class FriendRequestService {

        private UserRepository userRepository;

        private final FriendRequestRepository friendRequestRepository;
        private final FriendRequestsMapper friendRequestsMapper;
        private final ContactRepository contactRepository;

        FriendRequestService(
                        FriendRequestRepository friendRequestRepository,
                        UserRepository userRepository,
                        FriendRequestsMapper friendRequestsMapper,
                        ContactRepository contactRepository) {

                this.friendRequestRepository = friendRequestRepository;
                this.userRepository = userRepository;
                this.friendRequestsMapper = friendRequestsMapper;
                this.contactRepository = contactRepository;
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
                                        friendRequests.get(i));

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
                                        friendRequests.get(i));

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

        @Transactional
        public void acceptFriendRequest(Long requestId, Long receiverId) {

                FriendRequest request = friendRequestRepository.findById(requestId)
                                .orElseThrow(() -> new ApiException(
                                                 HttpStatus.NOT_FOUND,
                                                "Friend request not found"));

                                                System.out.println(" receiver " + receiverId);
                                                System.out.println("request" + request.getReceiverId().getId());
                if (!request.getReceiverId().getId().equals(receiverId)) {
                        throw new ApiException(
                                        HttpStatus.FORBIDDEN,
                                        "This request does not belong to you");
                }

                User sender = request.getSenderId();
                User receiver = request.getReceiverId();

                contactRepository.save(new Contact(sender, receiver));

                friendRequestRepository.delete(request);
        }

        @Transactional
        public void deleteFriendRequest(Long requestId, Long receiverId) {

                FriendRequest request = friendRequestRepository.findById(requestId)
                                .orElseThrow(() -> new ApiException(
                                                HttpStatus.NOT_FOUND,
                                                "Friend request not found"));

                if (!request.getReceiverId().getId().equals(receiverId)) {
                        throw new ApiException(
                                        HttpStatus.FORBIDDEN,
                                        "This request does not belong to you");
                }

                friendRequestRepository.delete(request);
        }

}
