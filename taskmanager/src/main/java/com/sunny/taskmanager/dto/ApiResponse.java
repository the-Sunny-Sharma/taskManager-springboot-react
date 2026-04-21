package com.sunny.taskmanager.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ApiResponse<T> {
    private boolean success;
    private String message;
    private T data;
    private LocalDateTime timestamp;

    //Private Constructor - force use of static factory methods below
    private ApiResponse(boolean success, String message, T data){
        this.success = success;
        this.message = message;
        this.data = data;
        this.timestamp = LocalDateTime.now();
    }

    //Success with data
    public static <T> ApiResponse<T> success(String message, T data){
        return new ApiResponse<>(true, message, data);
    }

    //Success without data (eg, delete)
    public static <T> ApiResponse<T> success(String message){
        return new ApiResponse<>(true, message, null);
    }

    //Error response
    public static <T> ApiResponse<T> error(String message){
        return new ApiResponse<>(false, message, null);
    }
}






