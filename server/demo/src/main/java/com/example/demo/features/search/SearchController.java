package com.example.demo.features.search;

import com.example.demo.features.search.dto.SearchPostsRequest;
import com.example.demo.features.search.dto.SearchUsersRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/search")
public class SearchController {

    @GetMapping("/users")
    public ResponseEntity<?> searchUsers(
            @Valid SearchUsersRequest request
    ) {
        return ResponseEntity.ok().build();
    }

    @GetMapping("/posts")
    public ResponseEntity<?> searchPosts(
            @Valid SearchPostsRequest request
    ) {
        return ResponseEntity.ok().build();
    }
}