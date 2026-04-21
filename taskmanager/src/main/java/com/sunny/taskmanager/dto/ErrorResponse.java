package com.sunny.taskmanager.dto;


// ErrorResponse.java  (can delete, replaced by ApiResponse)

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class ErrorResponse {
    private int status;
    private String message;
    private LocalDateTime timestamp;
}
