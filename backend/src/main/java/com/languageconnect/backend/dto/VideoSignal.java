package com.languageconnect.backend.dto;

import lombok.Data;

@Data
public class VideoSignal {

    private String sender;
    private String receiver;
    private String type;
    private Object data;
}