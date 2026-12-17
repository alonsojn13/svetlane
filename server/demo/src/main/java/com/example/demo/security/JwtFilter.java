package com.example.demo.security;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.example.demo.features.social.user.User;
import com.example.demo.features.social.user.UserRepository;

import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtFilter extends OncePerRequestFilter {

    private final JwtService jwtService;

    private UserRepository userRepository;

    public JwtFilter(JwtService jwtService, UserRepository userRepository) {
        this.jwtService = jwtService;
        this.userRepository = userRepository;

    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {

        // 1. read the header authorization

        String header = request.getHeader("Authorization");

        // 2. check if have bearer token format
        if (header != null && header.startsWith("Bearer ")) {
            String token = header.substring(7);

            try {

                // 3. check token of the header
                String userId = jwtService.getId(token);

                // ROLES:

                Optional<User> optionalUser = userRepository.findById(Long.valueOf(userId));

                if (optionalUser.isEmpty()) {
                    System.out.println("Usuario no encontrado: " + userId);

                    response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                    return;
                }

                User user = optionalUser.get();

                var authorities = List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole()));


                // 4. Telling to spring who is the authenticated user
                UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(
                        userId, null, authorities);

                        
                // 5. Tell to spring, this request has an authenticated user.
                SecurityContextHolder
                        .getContext()
                        .setAuthentication(authentication);

                System.out.println(SecurityContextHolder.getContext()
                                .getAuthentication()
                                .getAuthorities());

            } catch (JwtException | IllegalArgumentException exception) {
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                return;
            }
        }
        filterChain.doFilter(request, response);

    }

}
