package com.example.demo.features.user;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PostMapping;

import com.example.demo.features.auth.dto.LoginRequest;
import com.example.demo.features.auth.dto.RegisterRequest;
import com.example.demo.features.user.dto.UpdateProfileRequest;
import com.example.demo.security.JwtService;
import com.example.demo.shared.ApiException;

import jakarta.transaction.Transactional;

@Service
public class UserService {

    private UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;

    }

    public User register(RegisterRequest request) {
        String email = request.email(); // improve by real ignore case.

        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Email is already registered");
        }

        String passwordHash = passwordEncoder.encode(request.password());

        User user = new User(
                request.name().trim(),
                request.lastname().trim(),
                email,
                passwordHash);

        return userRepository.save(user);
    }

    public String login(LoginRequest request) {
        String email = request.email();

        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));

        if (!passwordEncoder.matches(
                request.password(),
                user.getPasswordHash())) {
            throw new BadCredentialsException(
                    "Invalid email or password");
        }

        System.out.println("es correcta");
        return jwtService.generateToken(
                user.getId(),
                user.getRole());

    }

    @Transactional
    public User findById(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));
    }

    public User updateProfile(
            Long authenticatedUserId,
            UpdateProfileRequest request) {
        User user = findById(authenticatedUserId);

        if (request.biography() != null) {
            user.setBiography(request.biography().trim());
        }

        if (request.avatarUrl() != null) {
            user.setAvatarUrl(request.avatarUrl().trim());
        }

        return userRepository.save(user);
    }

    public void deleteAccount(
            Long authenticatedUserId,
            String rawPassword) {
        User user = findById(authenticatedUserId);

        if (!passwordEncoder.matches(
                rawPassword,
                user.getPasswordHash())) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "Invalid password");
        }

        userRepository.delete(user);
    }

}
