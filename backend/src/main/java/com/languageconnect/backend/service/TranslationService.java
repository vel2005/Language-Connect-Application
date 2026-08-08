package com.languageconnect.backend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class TranslationService {

    private final GeminiService geminiService;

    public String translate(
            String text,
            String source,
            String target
    ) {
        if (text == null || text.trim().isEmpty()) {
            return "";
        }

        String srcCode = (source != null && !source.trim().isEmpty()) ? source.trim() : "en";
        String tgtCode = (target != null && !target.trim().isEmpty()) ? target.trim() : "en";

        try {
            String prompt = String.format(
                    "Translate the following text from language code '%s' to language code '%s'. Provide ONLY the translated text without quotes, markdown formatting, introductory text, or explanations. Preserve numbers, formatting, and punctuation:\n\n%s",
                    srcCode, tgtCode, text.trim()
            );

            String result = geminiService.askGemini(prompt);
            if (result == null || result.trim().isEmpty()) {
                return "Translation failed. Please try again.";
            }

            // Strip any accidental markdown formatting or surrounding quotes
            String cleaned = result.trim()
                    .replaceAll("^```[a-zA-Z]*\\n?", "")
                    .replaceAll("\\n?```$", "")
                    .trim();

            if (cleaned.startsWith("\"") && cleaned.endsWith("\"") && cleaned.length() > 1) {
                cleaned = cleaned.substring(1, cleaned.length() - 1).trim();
            }

            return cleaned;
        } catch (Exception e) {
            System.err.println("Translation service error: " + e.getMessage());
            return "Translation failed. Please try again.";
        }
    }
}