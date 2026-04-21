package com.sunny.taskmanager.dto;

import com.sunny.taskmanager.entity.TaskStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

//What client sends (request body) - DTO(Data Transfer Object)
@Data
public class TaskRequest {

    @NotBlank(message = "Title cannot be empty")
    @Size(max = 255, message = "Title too long")
    private String title;

    @Size(max = 500, message = "Description too long")
    private String description;

    @NotNull(message = "Status is required")
    private TaskStatus status;

}
