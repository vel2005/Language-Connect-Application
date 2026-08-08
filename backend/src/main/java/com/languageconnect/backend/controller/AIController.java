package com.languageconnect.backend.controller;

import com.languageconnect.backend.service.GeminiService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AIController {

    private final GeminiService geminiService;

    @PostMapping("/correct")
    public Map<String, String> correctGrammar(
            @RequestBody Map<String, String> request
    ) {
        if (request == null || !request.containsKey("text") || request.get("text") == null) {
            return Map.of("result", "Please enter a sentence to check grammar.");
        }

        String text = request.get("text").trim();
        if (text.isEmpty()) {
            return Map.of("result", "Please enter a sentence to check grammar.");
        }

        String prompt =
                """
                Correct the grammar of this sentence.

                Give:
                1. Corrected sentence
                2. Explanation

                Sentence:
                """ + text;

        String response = geminiService.askGemini(prompt);

        return Map.of(
                "result",
                (response != null && !response.trim().isEmpty()) ? response.trim() : "Unable to check grammar. Please try again."
        );
    }
}