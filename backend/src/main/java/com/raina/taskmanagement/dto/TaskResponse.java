package com.raina.taskmanagement.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class TaskResponse {
    private Long id;
    private String title;
    private String description;
    private String status;
    private UserInfo assignedTo;
    private UserInfo createdBy;
    private LocalDateTime createdAt;

    @Data
    public static class UserInfo {
        private Long id;
        private String name;
        private String email;
    }
}