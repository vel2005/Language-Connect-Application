package com.languageconnect.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "messages")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String senderEmail;

    private String receiverEmail;

    @Column(columnDefinition = "TEXT")
    private String content;

    private LocalDateTime timestamp;

    public String getSender() {
        return senderEmail;
    }

    public String getReceiver() {
        return receiverEmail;
    }
}