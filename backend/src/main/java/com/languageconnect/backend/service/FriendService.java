package com.languageconnect.backend.service;

import com.languageconnect.backend.entity.*;
import com.languageconnect.backend.repository.FriendRequestRepository;
import com.languageconnect.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
@Service
@RequiredArgsConstructor
public class FriendService {

    private final FriendRequestRepository friendRequestRepository;
    private final UserRepository userRepository;

    public String sendRequest(
            String senderEmail,
            Long receiverId
    ) {

        User sender = userRepository
                .findByEmail(senderEmail)
                .orElseThrow(() -> new RuntimeException("Sender not found"));

        User receiver = userRepository
                .findById(receiverId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (sender.getId().equals(receiver.getId())) {
            return "You cannot send a friend request to yourself";
        }

        java.util.Optional<FriendRequest> existingOpt =
                friendRequestRepository.findBetweenUsers(sender, receiver);

        if (existingOpt.isPresent()) {
            FriendRequest existing = existingOpt.get();
            if (existing.getStatus() == RequestStatus.ACCEPTED) {
                return "You are already friends!";
            } else if (existing.getStatus() == RequestStatus.PENDING) {
                if (existing.getSender().getId().equals(sender.getId())) {
                    return "Friend request already sent!";
                } else {
                    existing.setStatus(RequestStatus.ACCEPTED);
                    friendRequestRepository.save(existing);
                    return "Friend request accepted! You are now friends.";
                }
            } else {
                existing.setSender(sender);
                existing.setReceiver(receiver);
                existing.setStatus(RequestStatus.PENDING);
                existing.setCreatedAt(LocalDateTime.now());
                friendRequestRepository.save(existing);
                return "Friend request sent";
            }
        }

        FriendRequest request =
                FriendRequest.builder()
                        .sender(sender)
                        .receiver(receiver)
                        .status(RequestStatus.PENDING)
                        .createdAt(LocalDateTime.now())
                        .build();

        friendRequestRepository.save(request);
        return "Friend request sent";
    }
    public List<FriendRequest> getPendingRequests(
        String email
) {

    User user = userRepository
            .findByEmail(email)
            .orElseThrow();

    return friendRequestRepository
            .findByReceiverAndStatus(
                    user,
                    RequestStatus.PENDING
            );
}
public void acceptRequest(Long requestId) {

    FriendRequest request =
            friendRequestRepository
                    .findById(requestId)
                    .orElseThrow();

    request.setStatus(
            RequestStatus.ACCEPTED
    );

    friendRequestRepository.save(request);
}
public void rejectRequest(Long requestId) {

    FriendRequest request =
            friendRequestRepository
                    .findById(requestId)
                    .orElseThrow();

    request.setStatus(
            RequestStatus.REJECTED
    );

    friendRequestRepository.save(request);
}
public List<String> getFriends(User user) {

    List<String> friends = new ArrayList<>();

    friendRequestRepository
            .findBySenderAndStatus(
                    user,
                    RequestStatus.ACCEPTED
            )
            .forEach(fr ->
                    friends.add(
                            fr.getReceiver().getUsername()
                    )
            );

    friendRequestRepository
            .findByReceiverAndStatus(
                    user,
                    RequestStatus.ACCEPTED
            )
            .forEach(fr ->
                    friends.add(
                            fr.getSender().getUsername()
                    )
            );

    return friends;
}
}