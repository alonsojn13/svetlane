package com.example.demo.features.post;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import com.example.demo.features.post.dto.CreatePostRequest;
import com.example.demo.features.post.dto.PostResponse;
import com.example.demo.features.social.user.User;
import com.example.demo.features.social.user.UserRepository;
import com.example.demo.features.social.user.mapper.UserMapper;

import org.springframework.http.HttpStatus;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.example.demo.ai.PostUser.PostAIUserService;
import com.example.demo.features.post.dto.CreatePostRequest;
import com.example.demo.shared.ApiException;

@Service
public class PostService {

    private final UserMapper userMapper;
    private PostRepository postRepository;
    private PostAIUserService postAIUserService;
    private UserRepository userRepository;

    public PostService(PostRepository postRepository, PostAIUserService postAIUserService,
            UserRepository userRepository, UserMapper userMapper) {
        this.postRepository = postRepository;
        this.postAIUserService = postAIUserService;
        this.userRepository = userRepository;
        this.userMapper = userMapper;
    }

    public List<PostResponse> getPosts() {
        List<Post> postsRaw = postRepository.findAll();

        List<PostResponse> refinedPosts = new ArrayList<>();

        for (int i = 0; i < postsRaw.size(); i++) {

            PostResponse post = new PostResponse(

                    userMapper.toResponse(postsRaw.get(i).getUser()),
                    postsRaw.get(i).getTitle(),
                    postsRaw.get(i).getContent(),
                    postsRaw.get(i).getPhotoUrl(),
                    postsRaw.get(i).getCreatedAt());

            refinedPosts.add(post);

        }

        return refinedPosts;
    }

    public Post createPost(
            Long authenticatedUserId,
            CreatePostRequest request) {

        User user = userRepository.findById(authenticatedUserId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        Post post = new Post(
                user,
                request.title(),
                request.content());

        return postRepository.save(post);
    }

    public Post findById(Long postId) {
        return postRepository.findById(postId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "Post not found"));
    }

    // User has been previously authenticated by controller.
    public void deletePost(
            Long authenticatedUserId,
            Long postId) {
        Post post = findById(postId);

        if (!post.getUser().getId().equals(authenticatedUserId)) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "You cannot delete this post");
        }

        postRepository.delete(post);
    }

    // AI POST AS USER 1
    // @Scheduled(fixedRate = 604800000) // each 1 week
    /*
     * 1 segundo = 1.000 ms
     * 1 minuto = 60000 ms
     * 1 hora = 3.600.000 ms
     * 1 semana = 604800000 ms
     */

    public void addPostAI() {
        try {

            Optional<User> optionalUser = userRepository.findById(Long.valueOf(1));

            User user = optionalUser.orElse(null);

            String title = "Good Morning";
            String prompt = "Create message about an interesting fact about biotechnology, neurosciense, galaxy, or AI, choose whatever topic you want, max 80 characters, only text without special characters.";

            String content = postAIUserService.createMessage(prompt);

            Post post = new Post(user, title, content.length() > 150 ? content.substring(0, 100) : content);

            postRepository.save(post);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

}
