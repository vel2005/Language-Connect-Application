package com.languageconnect.backend.dto;

import lombok.Data;

@Data
public class RegisterRequest {

    private String name;
    private String username;
    private String email;
    private String password;
    private String nativeLanguage;
    private String learningLanguage;
}