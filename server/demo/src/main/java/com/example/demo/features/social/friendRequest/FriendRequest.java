package com.example.demo.features.social.friendRequest;

import java.time.Instant;

import com.example.demo.features.social.user.User;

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
@Table(name = "friend_requests")
public class FriendRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="sender_id", nullable = false)
    private User senderId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="receiver_id", nullable = false)
    private User receiverId;

    @Column(name="created_at")
    private Instant createdAt = Instant.now();


    protected FriendRequest(){

    }


    public FriendRequest(User senderId, User receiverId) {
        this.senderId = senderId;
        this.receiverId = receiverId;
    }




    public Long getId() {
        return id;
    }


    public void setId(Long id) {
        this.id = id;
    }


    public User getSenderId() {
        return senderId;
    }


    public void setSenderId(User senderId) {
        this.senderId = senderId;
    }


    public User getReceiverId() {
        return receiverId;
    }


    public void setReceiverId(User receiverId) {
        this.receiverId = receiverId;
    }


    public Instant getCreatedAt() {
        return createdAt;
    }


    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }


    @Override
    public String toString() {
        return "FriendRequest [id=" + id + ", senderId=" + senderId + ", receiverId=" + receiverId + ", createdAt="
                + createdAt + "]";
    }



    

    
    
    
}
