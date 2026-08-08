package com.languageconnect.backend.service;

import com.languageconnect.backend.dto.LoginRequest;
import com.languageconnect.backend.dto.RegisterRequest;
import com.languageconnect.backend.dto.UpdateProfileRequest;
import com.languageconnect.backend.dto.UserProfileResponse;
import com.languageconnect.backend.entity.User;
import com.languageconnect.backend.repository.UserRepository;
import com.languageconnect.backend.security.JwtService;
import lombok.RequiredArgsConstructor;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
@Service
@RequiredArgsConstructor
public class UserService {
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    public User register(RegisterRequest request) {

        String name = request.getName();
        if (name == null || name.isBlank()) {
            name = request.getUsername();
        }

        User user = User.builder()
        .name(name)
        .username(request.getUsername())
        .email(request.getEmail())
        .password(passwordEncoder.encode(request.getPassword()))
        .nativeLanguage(request.getNativeLanguage())
        .learningLanguage(request.getLearningLanguage())
        .createdAt(LocalDateTime.now())
        .build();

        return userRepository.save(user);
    }
    public String login(LoginRequest request) {

    User user = userRepository
            .findByEmail(request.getEmail())
            .orElseThrow();

    if (!passwordEncoder.matches(
            request.getPassword(),
            user.getPassword()
    )) {
        throw new RuntimeException(
                "Invalid Credentials"
        );
    }

    return jwtService.generateToken(
            user.getEmail()
    );
}
public UserProfileResponse getProfile(String email) {

    User user = userRepository
            .findByEmail(email)
            .orElseThrow();

    return UserProfileResponse.builder()
            .id(user.getId())
            .name(user.getName())
            .username(user.getUsername())
            .email(user.getEmail())
            .nativeLanguage(user.getNativeLanguage())
            .learningLanguage(user.getLearningLanguage())
            .bio(user.getBio())
            .profilePicture(user.getProfilePicture())
            .build();
}
public User updateProfile(
        String email,
        UpdateProfileRequest request
) {

    User user = userRepository
            .findByEmail(email)
            .orElseThrow();

    user.setName(
            request.getName()
    );

    user.setNativeLanguage(
            request.getNativeLanguage()
    );

    user.setLearningLanguage(
            request.getLearningLanguage()
    );

    user.setBio(
            request.getBio()
    );

    return userRepository.save(user);
}
public List<User> searchUsers(
        String keyword
) {
    if (keyword == null || keyword.isBlank()) {
        return userRepository.findAll();
    }

    Set<User> resultSet = new LinkedHashSet<>();
    resultSet.addAll(userRepository.findByUsernameContainingIgnoreCase(keyword));
    resultSet.addAll(userRepository.findByNameContainingIgnoreCase(keyword));
    resultSet.addAll(userRepository.findByLearningLanguageContainingIgnoreCase(keyword));
    resultSet.addAll(userRepository.findByNativeLanguageContainingIgnoreCase(keyword));

    return new ArrayList<>(resultSet);
}

}