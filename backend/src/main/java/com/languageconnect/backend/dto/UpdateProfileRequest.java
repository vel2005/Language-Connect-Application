package com.languageconnect.backend.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateProfileRequest {

    private String name;

    private String nativeLanguage;

    private String learningLanguage;

    private String bio;
}