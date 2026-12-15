package com.example.demo.features.post;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.example.demo.features.user.User;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity 
@Table(name = "posts") 
public class Post {

    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Hibernate handle this relation will use id in db, in server this allow post.getUser().getName();
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user; 
    
    @Column(length=50, nullable = false)
    private String title;
    
    @Column(length=200, nullable = false)
    private String description;
    
    @Column(length=500)
    private String photoUrl = "";

    @Column(nullable = false)
    private Instant createdAt = Instant.now();
    

    protected Post(){}


    public Post(User user, String title, String description) {
        this.user = user;
        this.title = title;
        this.description = description;
    }


    public User getUser() {
        return user;
    }


    public void setUser(User user) {
        this.user = user;
    }




    
}
