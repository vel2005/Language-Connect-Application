package com.languageconnect.backend.repository;

import com.languageconnect.backend.entity.FriendRequest;
import com.languageconnect.backend.entity.RequestStatus;
import com.languageconnect.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FriendRequestRepository
        extends JpaRepository<FriendRequest, Long> {

    List<FriendRequest> findByReceiverAndStatus(
            User receiver,
            RequestStatus status
    );

    List<FriendRequest> findBySenderAndStatus(
            User sender,
            RequestStatus status
    );
    boolean existsBySenderAndReceiver(
        User sender,
        User receiver
    );

    @org.springframework.data.jpa.repository.Query("""
        SELECT fr FROM FriendRequest fr
        WHERE (fr.sender = :user1 AND fr.receiver = :user2)
           OR (fr.sender = :user2 AND fr.receiver = :user1)
    """)
    java.util.Optional<FriendRequest> findBetweenUsers(
        @org.springframework.data.repository.query.Param("user1") User user1,
        @org.springframework.data.repository.query.Param("user2") User user2
    );
}