package com.languageconnect.backend.controller;

import com.languageconnect.backend.service.TranslationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/translate")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class TranslationController {
 
    private final TranslationService translationService;
 
    @PostMapping(produces = "application/json;charset=UTF-8")
    public Map<String, String> translate(
            @RequestBody Map<String, String> request
    ) {
        if (request == null || !request.containsKey("text") || request.get("text") == null) {
            return Map.of("translatedText", "");
        }

        String text = request.get("text");
        String source = request.getOrDefault("source", "en");
        String target = request.getOrDefault("target", "ta");

        String translated = translationService.translate(text, source, target);

        return Map.of(
                "translatedText",
                translated != null ? translated : ""
        );
    }
}