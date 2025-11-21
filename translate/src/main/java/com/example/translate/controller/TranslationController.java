package com.example.translate.controller;

import org.springframework.web.bind.annotation.*;

import com.example.translate.service.GeminiService;

import java.util.Map;

@RestController
@RequestMapping("/api/translate")
@CrossOrigin(origins = "*")
public class TranslationController {

    private final GeminiService geminiService;

    public TranslationController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @PostMapping
    public Map<String, String> translate(@RequestBody Map<String, String> request) {
        String originalText = request.get("text");

        if (originalText == null || originalText.isBlank()) {
            return Map.of("error", "Vui lòng nhập văn bản cần dịch");
        }

        String translatedText = geminiService.translateJapaneseToVietnamese(originalText);

        return Map.of(
                "original", originalText,
                "translated", translatedText);
    }
}