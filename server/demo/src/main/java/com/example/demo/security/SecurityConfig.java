package com.example.demo.security;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

/* 
// Anyone can make post in auth:

.requestMatchers(
        HttpMethod.POST,
        "/api/v1/auth/**")
.permitAll()

// Admins can create/update/delete products
.requestMatchers(
        HttpMethod.POST,
        "/api/v1/products/**")
.hasRole("ADMIN")

  .requestMatchers(
        HttpMethod.PATCH,
        "/api/v1/products/**")
.hasRole("ADMIN")

  .requestMatchers(
        HttpMethod.DELETE,
        "/api/v1/products/**")
.hasRole("ADMIN")

// Every other endpoint needs authentication
.requestMatchers("/api/v1/**")
.authenticated()
*/

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

        private final JwtFilter jwtFilter;

        public SecurityConfig(JwtFilter jwtFilter) {
                this.jwtFilter = jwtFilter;
        }

        @Bean
        public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

                // STATELESS = server doesn't save session, each request needs to bring their
                // jwt.
                http
                                .csrf(csrf -> csrf.disable())
                                .cors(cors -> {
                                })
                                .formLogin(form -> form.disable())
                                .httpBasic(basic -> basic.disable())
                                .sessionManagement(session -> session
                                                .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                                .authorizeHttpRequests(auth -> auth

                                                // Mandatory, because navigator sends a previous request
                                                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                                                // ---- AUTH |----------------
                                                .requestMatchers(
                                                                HttpMethod.GET,
                                                                "/api/v1/auth/**")
                                                .permitAll()

                                                .requestMatchers(
                                                                HttpMethod.POST,
                                                                "/api/v1/auth/**")
                                                .permitAll()

                                                // ---- USERS |----------------
                                                .requestMatchers(
                                                                HttpMethod.GET,
                                                                "/api/v1/users/**")
                                                .authenticated()

                                                .requestMatchers(
                                                                HttpMethod.POST,
                                                                "/api/v1/users/**")
                                                .authenticated()

                                                // ---- AI |----------------
                                                .requestMatchers(
                                                                HttpMethod.GET,
                                                                "/api/v1/posts/ai")
                                                .permitAll()

                                                // ---- POSTS |----------------
                                                .requestMatchers(
                                                                HttpMethod.GET,
                                                                "/api/v1/posts/**")
                                                .authenticated()

                                                .requestMatchers(
                                                                HttpMethod.POST,
                                                                "/api/v1/posts/**")
                                                .authenticated()

                                                // ---- FRIEND REQUESTS |----------------
                                                .requestMatchers(
                                                                HttpMethod.GET,
                                                                "/api/v1/friend-requests/**")
                                                .authenticated()

                                                .requestMatchers(
                                                                HttpMethod.POST,
                                                                "/api/v1/friend-requests/**")
                                                .authenticated()

                                                .requestMatchers(
                                                                HttpMethod.DELETE,
                                                                "/api/v1/friend-requests/**")
                                                .authenticated()

                                                // ---- CONTACTS |----------------
                                                .requestMatchers(
                                                                HttpMethod.GET,
                                                                "/api/v1/contacts")
                                                .authenticated()

                                                // ---- CHAT & MESSAGES |----------------

                                                .requestMatchers(
                                                                HttpMethod.GET,
                                                                "/api/v1/chat/**")
                                                .authenticated()

                                                .requestMatchers(
                                                                HttpMethod.POST,
                                                                "/api/v1/chat/**")
                                                .authenticated()

                                                .requestMatchers(
                                                                HttpMethod.GET,
                                                                "/api/v1/messages/**")
                                                .authenticated()

                                                .requestMatchers(
                                                                HttpMethod.POST,
                                                                "/api/v1/messages/**")
                                                .authenticated()

                                                // All doesn't matches will be blocked

                                                .anyRequest()
                                                .denyAll()

                                )

                                .addFilterBefore(
                                                jwtFilter,
                                                UsernamePasswordAuthenticationFilter.class);

                return http.build();
        }

        // App CORS Permisions.

        @Bean
        CorsConfigurationSource corsConfigurationSource() {
                CorsConfiguration configuration = new CorsConfiguration();

                configuration.setAllowedOrigins(List.of("http://localhost:5173", "http://192.168.1.88:5173"));
                configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
                configuration.setAllowedHeaders(List.of("*"));

                UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
                source.registerCorsConfiguration("/**", configuration);

                return source;
        }

        @Bean
        public PasswordEncoder passwordEncoder() {
                return new BCryptPasswordEncoder();
        }
}