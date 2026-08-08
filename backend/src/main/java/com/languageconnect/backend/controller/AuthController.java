package com.languageconnect.backend.controller;

import com.languageconnect.backend.dto.LoginRequest;
import com.languageconnect.backend.dto.LoginResponse;
import com.languageconnect.backend.dto.RegisterRequest;
import com.languageconnect.backend.entity.User;
import com.languageconnect.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin("*")
public class AuthController {

    private final UserService userService;

    @PostMapping("/register")
    public User register(@RequestBody RegisterRequest request) {
        return userService.register(request);
    }
    @PostMapping("/login")
public LoginResponse login(
        @RequestBody LoginRequest request
) {

    String token =
            userService.login(request);

    return new LoginResponse(token);
}
}