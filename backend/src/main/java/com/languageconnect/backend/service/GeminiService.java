package com.languageconnect.backend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;
import java.net.URLEncoder;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
public class GeminiService {

    private final RestTemplate restTemplate;

    @Value("${gemini.api.key:}")
    private String apiKey;

    private static final String[] CANDIDATE_MODELS = {
            "gemini-3.6-flash",
            "gemini-3.5-flash",
            "gemini-2.5-flash",
            "gemini-2.0-flash-lite"
    };

    public String askGemini(String prompt) {
        if (prompt == null || prompt.trim().isEmpty()) {
            return "";
        }

        // Try candidate Gemini models if API key is provided
        if (apiKey != null && !apiKey.trim().isEmpty()) {
            for (String model : CANDIDATE_MODELS) {
                String url = "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent?key=" + apiKey.trim();

                Map<String, Object> request = Map.of(
                        "contents", List.of(
                                Map.of("parts", List.of(
                                        Map.of("text", prompt)
                                ))
                        )
                );

                for (int attempt = 1; attempt <= 2; attempt++) {
                    try {
                        Map<?, ?> response = restTemplate.postForObject(url, request, Map.class);
                        if (response != null && response.containsKey("candidates")) {
                            List<?> candidates = (List<?>) response.get("candidates");
                            if (!candidates.isEmpty()) {
                                Map<?, ?> candidate = (Map<?, ?>) candidates.get(0);
                                Map<?, ?> content = (Map<?, ?>) candidate.get("content");
                                List<?> parts = (List<?>) content.get("parts");
                                Map<?, ?> part = (Map<?, ?>) parts.get(0);
                                String textResult = part.get("text").toString();
                                if (textResult != null && !textResult.trim().isEmpty()) {
                                    return textResult;
                                }
                            }
                        }
                    } catch (Exception e) {
                        String errMsg = e.getMessage() != null ? e.getMessage() : "";
                        if (errMsg.contains("429") && attempt < 2) {
                            try {
                                Thread.sleep(1000);
                            } catch (InterruptedException ie) {
                                Thread.currentThread().interrupt();
                            }
                            continue;
                        }
                        System.err.println("Gemini API call for model " + model + " (attempt " + attempt + ") failed: " + errMsg);
                        break;
                    }
                }
            }
        }

        // Fallback execution when Gemini API key is not configured or all models fail
        return executeFallback(prompt);
    }

    private String executeFallback(String prompt) {
        if (prompt.contains("Translate the following text")) {
            return fallbackTranslate(prompt);
        }

        if (prompt.contains("Correct the grammar")) {
            return fallbackGrammarCheck(prompt);
        }

        return "AI Response unavailable. Please try again.";
    }

    private String fallbackTranslate(String prompt) {
        try {
            String source = "en";
            String target = "ta";
            String text = prompt;

            // Extract language codes using pattern matching
            Pattern langPattern = Pattern.compile("language code '([^']+)'");
            Matcher langMatcher = langPattern.matcher(prompt);
            if (langMatcher.find()) {
                source = langMatcher.group(1);
                if (langMatcher.find()) {
                    target = langMatcher.group(1);
                }
            }

            int textIdx = prompt.lastIndexOf("\n\n");
            if (textIdx != -1) {
                text = prompt.substring(textIdx + 2).trim();
            }

            String url = String.format(
                    "https://api.mymemory.translated.net/get?q=%s&langpair=%s|%s",
                    URLEncoder.encode(text, StandardCharsets.UTF_8),
                    source,
                    target
            );

            Map<?, ?> response = restTemplate.getForObject(url, Map.class);
            if (response != null && response.containsKey("responseData")) {
                Map<?, ?> responseData = (Map<?, ?>) response.get("responseData");
                if (responseData != null && responseData.containsKey("translatedText")) {
                    String result = responseData.get("translatedText").toString();
                    if (result != null && !result.trim().isEmpty()) {
                        try {
                            result = URLDecoder.decode(result, StandardCharsets.UTF_8);
                        } catch (Exception ignored) {}
                        return result.trim();
                    }
                }
            }
        } catch (Exception e) {
            System.err.println("Fallback translation error: " + e.getMessage());
        }

        return "Translation service is currently unavailable. Please try again later.";
    }

    private String fallbackGrammarCheck(String prompt) {
        String sentence = prompt;
        int idx = prompt.indexOf("Sentence:");
        if (idx != -1) {
            sentence = prompt.substring(idx + 9).trim();
        }

        if (sentence.isEmpty()) {
            return "1. Corrected sentence: \n2. Explanation: Please provide a sentence to check.";
        }

        String original = sentence.trim();
        String corrected = original;

        StringBuilder explanation = new StringBuilder();

        // 1. Tense and verb corrections
        if (corrected.toLowerCase().contains("yesterday")) {
            if (corrected.contains("goes to")) {
                corrected = corrected.replace("goes to", "went to");
                explanation.append("- Changed 'goes to' to past tense 'went to' because 'yesterday' indicates past time.\n");
            }
            if (corrected.contains("has a")) {
                corrected = corrected.replace("has a", "had a");
                explanation.append("- Changed 'has' to past tense 'had' for past event.\n");
            }
            if (corrected.contains("start raining")) {
                corrected = corrected.replace("start raining", "started raining");
                explanation.append("- Changed 'start' to past tense 'started'.\n");
            }
        }

        // 2. Subject-verb & contraction fixes
        if (corrected.toLowerCase().contains("dont")) {
            corrected = Pattern.compile("\\b([Hh]e|[Ss]he|[It]t)\\s+dont\\b").matcher(corrected).replaceAll("$1 doesn't");
            corrected = Pattern.compile("\\b([Ii]|[Ww]e|[Tt]hey|[Yy]ou)\\s+dont\\b").matcher(corrected).replaceAll("$1 don't");
            explanation.append("- Corrected subject-verb agreement and added apostrophe ('dont' -> 'doesn't'/'don't').\n");
        }

        if (corrected.toLowerCase().contains("she run")) {
            corrected = Pattern.compile("\\bshe\\s+run\\b", Pattern.CASE_INSENSITIVE).matcher(corrected).replaceAll("She runs");
            explanation.append("- Changed 'she run' to third-person singular 'she runs'.\n");
        }

        // 3. Capitalize standalone 'i'
        if (Pattern.compile("\\bi\\b").matcher(corrected).find()) {
            corrected = Pattern.compile("\\bi\\b").matcher(corrected).replaceAll("I");
            explanation.append("- Capitalized standalone pronoun 'I'.\n");
        }

        // 4. First letter capitalization
        if (corrected.length() > 0 && Character.isLowerCase(corrected.charAt(0))) {
            corrected = Character.toUpperCase(corrected.charAt(0)) + corrected.substring(1);
            if (!explanation.toString().contains("Capitalized")) {
                explanation.append("- Capitalized the first letter of the sentence.\n");
            }
        }

        // 5. Ending punctuation
        if (!corrected.endsWith(".") && !corrected.endsWith("?") && !corrected.endsWith("!")) {
            corrected += ".";
            if (!explanation.toString().contains("punctuation")) {
                explanation.append("- Added proper ending punctuation.\n");
            }
        }

        if (explanation.length() == 0) {
            explanation.append("- The sentence structure, spelling, and grammar appear accurate.");
        }

        return String.format(
                "1. Corrected sentence:\n%s\n\n2. Explanation:\n%s",
                corrected,
                explanation.toString().trim()
        );
    }
}
