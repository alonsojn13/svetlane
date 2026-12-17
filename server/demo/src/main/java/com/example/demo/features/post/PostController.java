package com.example.demo.features.post;

import org.springframework.web.bind.annotation.RestController;

import com.example.demo.features.post.dto.CreatePostRequest;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/api/v1/posts")
public class PostController {

    private PostService postService;

    public PostController(PostService postService) {
        this.postService = postService;
    }


    @GetMapping
    public ResponseEntity<?> getPosts() {
         return ResponseEntity
                .status(201)
                .body(postService.getPosts());
    }


    @PostMapping
    public ResponseEntity<?> createPost(
           Authentication authentication,  @Valid @RequestBody CreatePostRequest request) {
            
            Long userId = currentUserId(authentication);

        Post post = postService.createPost(userId, request);

        return ResponseEntity
                .status(201)
                .body(post);

    }

    @GetMapping("/{postId}")
    public ResponseEntity<?> getPost(
            @PathVariable Long postId) {
         return ResponseEntity.ok(
                postService.findById(postId)
        );
    }

    @DeleteMapping("/{postId}")
    public ResponseEntity<Void> deletePost(
            Authentication authentication,
            @PathVariable Long postId) {
        Long userId = currentUserId(authentication);

        postService.deletePost(userId, postId);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/ai")
    public void addPostAI() {
        postService.addPostAI();
    }

    private Long currentUserId(Authentication authentication) {
        return Long.valueOf(authentication.getName());
    }

}
