package com.languageconnect.backend.controller;

import com.languageconnect.backend.dto.VideoSignal;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
@RequiredArgsConstructor
public class VideoCallController {

    private final SimpMessagingTemplate messagingTemplate;

    @MessageMapping("/video")
    public void signal(VideoSignal signal) {
       
        messagingTemplate.convertAndSend(
                "/topic/video",
                signal
        );
       
    }
}