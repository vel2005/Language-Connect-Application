package com.languageconnect.backend.controller;
import com.languageconnect.backend.entity.User;
import com.languageconnect.backend.repository.UserRepository;
import com.languageconnect.backend.entity.FriendRequest;
import com.languageconnect.backend.security.JwtService;
import com.languageconnect.backend.service.FriendService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/friends")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class FriendController {

    private final FriendService friendService;
    private final JwtService jwtService;
    private final UserRepository userRepository;

    @PostMapping("/request/{receiverId}")
    public String sendRequest(
            @PathVariable Long receiverId,
            @RequestHeader("Authorization")
            String authHeader
    ) {

        String token =
                authHeader.substring(7);

        String email =
                jwtService.extractEmail(token);

        return friendService.sendRequest(
                email,
                receiverId
        );
    }
    @GetMapping("/requests")
public List<FriendRequest> getRequests(
        @RequestHeader("Authorization")
        String authHeader
) {

    String token = authHeader.substring(7);

    String email =
            jwtService.extractEmail(token);

    return friendService
            .getPendingRequests(email);
}
@PutMapping("/accept/{requestId}")
public String acceptRequest(
        @PathVariable Long requestId
) {

    friendService.acceptRequest(
            requestId
    );

    return "Friend request accepted";
}
@PutMapping("/reject/{requestId}")
public String rejectRequest(
        @PathVariable Long requestId
) {

    friendService.rejectRequest(
            requestId
    );

    return "Friend request rejected";
}

@GetMapping("/list/{userId}")
public List<String> getFriends(
        @PathVariable Long userId
) {

    User user = userRepository
            .findById(userId)
            .orElseThrow();

    return friendService.getFriends(user);
}
@GetMapping("/list")
public List<String> getFriends(
        @RequestHeader("Authorization")
        String authHeader
) {

    String token =
            authHeader.substring(7);

    String email =
            jwtService.extractEmail(token);

    User user =
            userRepository
                    .findByEmail(email)
                    .orElseThrow();

    return friendService.getFriends(user);
}
}