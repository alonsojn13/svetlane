package com.example.demo.post;

import org.springframework.stereotype.Service;

@Service
public class PostService {

    private PostRepository repository;

    public PostService(PostRepository repository) {
        this.repository = repository;
    }
            
    
    public void createPost(String str) {

    }

    public void findAllPosts(String str){
        
    }

}
