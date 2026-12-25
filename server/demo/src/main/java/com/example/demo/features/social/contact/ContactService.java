package com.example.demo.features.social.contact;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.example.demo.features.post.Post;
import com.example.demo.features.post.PostRepository;
import com.example.demo.features.social.contact.dto.ContactResponse;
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
        private final PostRepository postRepository;

        public ContactService(
                        ContactRepository contactRepository,
                        UserRepository userRepository,
                        UserMapper userMapper,
                        PostRepository postRepository) {

                this.contactRepository = contactRepository;
                this.userRepository = userRepository;
                this.userMapper = userMapper;
                this.postRepository = postRepository;
        }

        public List<ContactResponse> getContacts(Long userId) {

                List<ContactResponse> response = new ArrayList<>();

                User currentUser = userRepository.findById(userId)
                                .orElseThrow(() -> new ApiException(
                                                HttpStatus.NOT_FOUND,
                                                "User not found"));

                // This ensures the search
                List<Contact> contacts = contactRepository.findAllByUser1OrUser2(
                                currentUser,
                                currentUser);

                for (Contact contact : contacts) {

                        User otherUser;

                        if (contact.getUser1().getId().equals(currentUser.getId())) {
                                otherUser = contact.getUser2();
                        } else {
                                otherUser = contact.getUser1();
                        }

                        Optional<Post> latestPost = postRepository.findFirstByUserOrderByCreatedAtDesc(otherUser);

                        String photoUrl = "";

                        if (latestPost.isPresent()) {
                                photoUrl = latestPost.get().getPhotoUrl();
                        }

                        ContactResponse contactResponse = new ContactResponse(
                                        otherUser.getId(),
                                        otherUser.getName(),
                                        otherUser.getLastname(),
                                        otherUser.getUsername(),
                                        otherUser.getBiography(),
                                        otherUser.getAvatarUrl(),
                                        otherUser.getCreatedAt(),
                                        photoUrl);

                        response.add(contactResponse);
                }

                return response;
        }
}