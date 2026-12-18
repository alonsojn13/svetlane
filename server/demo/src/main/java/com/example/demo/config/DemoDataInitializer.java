package com.example.demo.config;

import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.demo.features.social.user.User;
import com.example.demo.features.social.user.UserRepository;
import com.example.demo.shared.ApiException;

@Configuration
public class DemoDataInitializer {

        @Bean
        ApplicationRunner initDemoUsers( // ApplicationRunner executes code when app has finished launching.
                        UserRepository userRepository,
                        PasswordEncoder passwordEncoder) { // Spring inyects dependencies without needing a constructor

                return args -> {
                        createUserIfNotExists(
                                        userRepository,
                                        passwordEncoder,
                                        "Kate",
                                        "Ross",
                                        "kate@gmail.com",
                                        "venezuela123",
                                        "ADMIN");

                        createUserIfNotExists(
                                        userRepository,
                                        passwordEncoder,
                                        "Alonso",
                                        "Núñez",
                                        "alonso@gmail.com",
                                        "venezuela123",
                                        "USER");
                };
        }

        private void createUserIfNotExists(
                        UserRepository userRepository,
                        PasswordEncoder passwordEncoder,
                        String name,
                        String lastname,
                        String email,
                        String plainPassword,
                        String role) {

                if (userRepository.existsByEmailIgnoreCase(email)) {
                        System.out.println("Demo user already exists: " + email);
                        return;
                }

                String hashedPassword = passwordEncoder.encode(plainPassword);

                User user = new User(
                                name,
                                lastname,
                                email,
                                hashedPassword);

                userRepository.save(user);

                System.out.println(
                                "Demo user created: " + email + " - " + role);
        }
}