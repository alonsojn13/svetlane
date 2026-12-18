package com.example.demo.features.social.friendRequest;
import java.util.Optional;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.features.social.user.User;

public interface FriendRequestRepository extends JpaRepository<FriendRequest, Long> {
        List<FriendRequest> findAllBySenderId(User userId);

        List<FriendRequest> findAllByReceiverId(User userId);

}
