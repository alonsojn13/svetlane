package com.example.demo.features.social.contact;

import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.example.demo.features.social.user.User;
import com.example.demo.features.social.user.UserRepository;
import com.example.demo.features.social.user.dto.UserInfoResponse;
import com.example.demo.features.social.user.mapper.UserMapper;
import com.example.demo.shared.ApiException;

@Service
public class ContactService {

        private final ContactRepository contactRepository;
        private final UserRepository userRepository;
        private final UserMapper userMapper;

        public ContactService(
                        ContactRepository contactRepository,
                        UserRepository userRepository,
                        UserMapper userMapper) {

                this.contactRepository = contactRepository;
                this.userRepository = userRepository;
                this.userMapper = userMapper;
        }

        public List<UserInfoResponse> getContacts(Long userId) {

                User currentUser = userRepository.findById(userId)
                                .orElseThrow(() -> new ApiException(
                                                HttpStatus.NOT_FOUND,
                                                "User not found"));

                // This ensures the search
                List<Contact> contacts = contactRepository.findAllByUser1OrUser2(
                                currentUser,
                                currentUser);

                // Returns a UserInfoResponse of the other user, not of our user. 
                List<UserInfoResponse> response = new ArrayList<>();

                for (Contact contact : contacts) {

                        User otherUser;

                        if (contact.getUser1().getId().equals(currentUser.getId())) {
                                otherUser = contact.getUser2();
                        } else {
                                otherUser = contact.getUser1();
                        }

                        response.add(userMapper.toResponse(otherUser));
                }

                return response;
        }
}