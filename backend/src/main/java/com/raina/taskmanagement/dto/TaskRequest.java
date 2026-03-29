package com.raina.taskmanagement.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class TaskRequest {
    @NotBlank
    private String title;
    private String description;
    private String status = "TODO";
    private Long assignedTo;   // user id
}