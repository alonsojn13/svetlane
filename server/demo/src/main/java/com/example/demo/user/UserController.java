package com.example.demo.user;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.user.dto.LoginRequest;
import com.example.demo.user.dto.LoginResponse;
import com.example.demo.user.dto.RegisterRequest;
import com.example.demo.user.dto.UserResponse;
import com.example.demo.user.mapper.UserMapper;

import jakarta.validation.Valid;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    private UserService userService;
    private UserMapper userMapper;

    public UserController(UserService userService, UserMapper userMapper) {
        this.userService = userService;
        this.userMapper = userMapper;
    }

    /*  */

    @GetMapping("/{id}")
    public ResponseEntity<?> profile(@PathVariable Long id){
        User user = userService.profile(id);
        
        UserResponse response = userMapper.toResponse(user);

        return ResponseEntity.ok(response);
        
    }


    /* Initials */
    @GetMapping("/healthcheck")
    public ResponseEntity<Map<String, String>> healthcheck() {
        Map<String, String> response = Map.of("status", "OK");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        System.out.println("almenos llega");
        userService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).build();

    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        String token = userService.login(request);

        return ResponseEntity.ok(new LoginResponse(token));
    }


}
