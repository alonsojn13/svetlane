package com.example.demo.post;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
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
    public void createPost(@RequestBody String entity) {
        postService.createPost(entity);
    }

    @GetMapping 
    public void findAllPosts(@RequestBody String entity) {
        postService.findAllPosts(entity);
    }

    @DeleteMapping
    public void deletePost(@RequestBody String entity) {
    }

    @GetMapping("/ai")
    public void addPostAI() {
        postService.addPostAI();
    }


    

}
