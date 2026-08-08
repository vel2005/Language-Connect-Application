package com.languageconnect.backend.controller;

import com.languageconnect.backend.dto.UpdateProfileRequest;
import com.languageconnect.backend.dto.UserProfileResponse;
import com.languageconnect.backend.security.JwtService;
import com.languageconnect.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import com.languageconnect.backend.entity.User;
import java.util.*;
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final JwtService jwtService;
    private final UserService userService;
 
   @GetMapping("/me")
public UserProfileResponse getProfile(
        @RequestHeader("Authorization") String authHeader
) {

    System.out.println("INSIDE /me");

    String token = authHeader.substring(7);

    String email = jwtService.extractEmail(token);

    System.out.println("EMAIL = " + email);

    return userService.getProfile(email);
}
    @PutMapping("/profile")
public User updateProfile(
        @RequestHeader("Authorization")
        String authHeader,
        @RequestBody
        UpdateProfileRequest request
) {

    String token =
            authHeader.substring(7);

    String email =
            jwtService.extractEmail(token);

    return userService.updateProfile(
            email,
            request
    );
}
 @GetMapping("/search")
public List<User> searchUsers(
        @RequestParam String keyword
) {

    return userService.searchUsers(
            keyword
    );
}             
}
