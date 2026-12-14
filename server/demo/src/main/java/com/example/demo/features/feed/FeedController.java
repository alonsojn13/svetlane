package com.example.demo.features.feed;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/feed")
public class FeedController {

    @GetMapping
    public ResponseEntity<?> getFeed() {
        return ResponseEntity.ok().build();
    }
}