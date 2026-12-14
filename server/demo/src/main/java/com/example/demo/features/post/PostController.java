package com.example.demo.features.post;

import org.springframework.web.bind.annotation.RestController;

import com.example.demo.features.post.dto.CreatePostRequest;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.http.ResponseEntity;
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

        @PostMapping
    public ResponseEntity<?> createPost(
            @Valid @RequestBody CreatePostRequest request
    ) {
        return ResponseEntity.status(201).build();
    }

    @GetMapping("/{postId}")
    public ResponseEntity<?> getPost(
            @PathVariable Long postId
    ) {
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{postId}")
    public ResponseEntity<Void> deletePost(
            @PathVariable Long postId
    ) {
        return ResponseEntity.noContent().build();
    }

    

    @GetMapping("/ai")
    public void addPostAI() {
        postService.addPostAI();
    }


    

}
