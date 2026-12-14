package com.example.demo.features.post;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.ai.PostUser.PostAIUserService;
import com.example.demo.features.user.User;
import com.example.demo.features.user.UserRepository;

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

    public void createPost(String str) {

    }

    public void findAllPosts(String str) {

    }


    // AI POST AS USER 1
    public void addPostAI() {
        try{
            
        Optional<User> optionalUser = userRepository.findById(Long.valueOf(1));

        User user = optionalUser.orElse(null);

        String title = "Test1";
        String description = postAIUserService.createMessage();

        System.out.println(description);
        Post post = new Post(user,title,description.length() > 150 ? description.substring(0,100) : description,"");

        postRepository.save(post);

        } catch(Exception e){
            System.out.println(e);
        }
    }

}
