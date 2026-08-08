package com.languageconnect.backend.controller;

import com.languageconnect.backend.dto.ChatMessage;
import com.languageconnect.backend.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
@RequiredArgsConstructor
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;
    private final MessageService messageService;

    @MessageMapping("/chat")
    public void sendMessage(
            @Payload ChatMessage message
    ) {

        messageService.saveMessage(
                message.getSender(),
                message.getReceiver(),
                message.getContent()
        );

        String senderTopic =
                "/topic/chat/" +
                message.getSender();

        String receiverTopic =
                "/topic/chat/" +
                message.getReceiver();

        messagingTemplate.convertAndSend(
                senderTopic,
                message
        );

        messagingTemplate.convertAndSend(
                receiverTopic,
                message
        );
    }
}