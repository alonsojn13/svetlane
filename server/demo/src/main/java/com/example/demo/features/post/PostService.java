package com.example.demo.features.post;

import java.util.List;
import java.util.Optional;

import com.example.demo.features.post.dto.CreatePostRequest;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.example.demo.ai.PostUser.PostAIUserService;
import com.example.demo.features.post.dto.CreatePostRequest;
import com.example.demo.features.user.User;
import com.example.demo.features.user.UserRepository;
import com.example.demo.shared.ApiException;

@Service
public class PostService {

    private PostRepository postRepository;
    private PostAIUserService postAIUserService;
    private UserRepository userRepository;

    public PostService(PostRepository postRepository, PostAIUserService postAIUserService,
            UserRepository userRepository) {
        this.postRepository = postRepository;
        this.postAIUserService = postAIUserService;
        this.userRepository = userRepository;
    }

    public List<Post> getPosts(){
        System.out.println("obtenienod------------");
        System.out.println(postRepository.findAll());
        return postRepository.findAll();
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
                        "Post not found"
                ));
    }

    // User has been previously authenticated by controller.
    public void deletePost(
            Long authenticatedUserId,
            Long postId
    ) {
        Post post = findById(postId);

        if (!post.getUser().getId().equals(authenticatedUserId)) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "You cannot delete this post"
            );
        }

        postRepository.delete(post);
    }


    

    // AI POST AS USER 1
    public void addPostAI() {
        try {

            Optional<User> optionalUser = userRepository.findById(Long.valueOf(1));

            User user = optionalUser.orElse(null);

            String title = "Test1";
            String description = postAIUserService.createMessage();

            System.out.println(description);
            Post post = new Post(user, title, description.length() > 150 ? description.substring(0, 100) : description);

            postRepository.save(post);

        } catch (Exception e) {
            System.out.println(e);
        }
    }

}
