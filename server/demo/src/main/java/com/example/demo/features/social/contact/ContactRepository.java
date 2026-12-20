package com.example.demo.features.social.contact;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.features.social.user.User;


public interface ContactRepository extends JpaRepository<Contact, Long> {

      List<Contact> findAllByUser1OrUser2(
            User user1,
            User user2
    );

}



