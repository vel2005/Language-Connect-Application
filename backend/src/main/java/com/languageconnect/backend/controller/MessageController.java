package com.languageconnect.backend.controller;

import com.languageconnect.backend.entity.Message;
import com.languageconnect.backend.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
@CrossOrigin("*")
public class MessageController {

    private final MessageService messageService;

    @GetMapping
    public List<Message> getMessages(
            @RequestParam String sender,
            @RequestParam String receiver
    ) {

        return messageService.getChatHistory(
                sender,
                receiver
        );
    }
}