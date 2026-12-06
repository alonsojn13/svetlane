package com.example.demo.security;

import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.stereotype.Service;
import io.jsonwebtoken.security.Keys;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;

@Service 
public class JwtService {
    

    // 1. create a key
    private final SecretKey key = Keys.hmacShaKeyFor("123456789123456789123456789123456789123456789".getBytes());


    // 2. generate a token with time, and add what we like to send: 
    public String generateToken(Long id, String role){
        Date now = new Date();
        Date exp = new Date(now.getTime() + 1000L * 60 * 60 * 24);
        
        return Jwts.builder()
                .subject(String.valueOf(id))
                // sends role too.
                .claim("role",role)
                .issuedAt(now)
                .expiration(exp)
                .signWith(key)
                .compact();
    }

    // 3. read token with the key generated and return the sent thing inside
    public String getId(String token){
        
        Claims claims = 
                Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();

        return claims.getSubject();
    }

    
}
