package com.languageconnect.backend.service;

import com.languageconnect.backend.entity.Message;
import com.languageconnect.backend.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepository messageRepository;

    public Message saveMessage(
            String senderEmail,
            String receiverEmail,
            String content
    ) {

        Message message = Message.builder()
                .senderEmail(senderEmail)
                .receiverEmail(receiverEmail)
                .content(content)
                .timestamp(LocalDateTime.now())
                .build();

        return messageRepository.save(message);
    }

    public List<Message> getChatHistory(
            String sender,
            String receiver
    ) {

        return messageRepository.getConversation(
                sender,
                receiver
        );
    }
}