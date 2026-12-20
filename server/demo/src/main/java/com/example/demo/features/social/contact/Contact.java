package com.example.demo.features.social.contact;

import java.time.Instant;

import com.example.demo.features.social.user.User;

import jakarta.persistence.*;

@Entity
@Table(name = "contacts")
public class Contact {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_1_id", nullable = false)
    private User user1;

    @ManyToOne
    @JoinColumn(name = "user_2_id", nullable = false)
    private User user2;

    @Column(name = "created_at")
    private Instant createdAt = Instant.now();

    protected Contact() {
    }

    // This ensure avoid users repeated.
    public Contact(User userA, User userB) {
        if (userA.getId() < userB.getId()) {
            this.user1 = userA;
            this.user2 = userB;
        } else {
            this.user1 = userB;
            this.user2 = userA;
        }
    }

        public User getUser1() {
        return user1;
    }

    public User getUser2() {
        return user2;
    }

}