package com.raina.taskmanagement.service;

import com.raina.taskmanagement.dto.TaskRequest;
import com.raina.taskmanagement.dto.TaskResponse;
import com.raina.taskmanagement.entity.Role;
import com.raina.taskmanagement.entity.Task;
import com.raina.taskmanagement.entity.TaskStatus;
import com.raina.taskmanagement.entity.User;
import com.raina.taskmanagement.repository.TaskRepository;
import com.raina.taskmanagement.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    public TaskService(TaskRepository taskRepository, UserRepository userRepository) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public TaskResponse createTask(TaskRequest request, String currentUserEmail) {
        User createdBy = userRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());

        // Safe status conversion
        try {
            task.setStatus(TaskStatus.valueOf(request.getStatus().toUpperCase().trim()));
        } catch (IllegalArgumentException e) {
            task.setStatus(TaskStatus.TODO);
        }

        task.setCreatedBy(createdBy);

        if (request.getAssignedTo() != null) {
            User assignedTo = userRepository.findById(request.getAssignedTo())
                    .orElseThrow(() -> new RuntimeException("Assigned user not found"));
            task.setAssignedTo(assignedTo);
        }

        Task savedTask = taskRepository.save(task);
        return mapToResponse(savedTask);
    }

    public List<TaskResponse> getAllTasks() {
        return taskRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<TaskResponse> getTasksByStatus(String status) {
        if (status == null || status.trim().isEmpty()) {
            return getAllTasks();
        }

        try {
            TaskStatus taskStatus = TaskStatus.valueOf(status.toUpperCase().trim());
            return taskRepository.findByStatus(taskStatus).stream()
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());   // ← This was missing or broken
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid status. Allowed values: TODO, IN_PROGRESS, DONE");
        }
    }

    public List<TaskResponse> getMyTasks(String currentUserEmail) {
        User user = userRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return taskRepository.findByAssignedToId(user.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public TaskResponse getTaskById(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        return mapToResponse(task);
    }

    @Transactional
    public TaskResponse updateTask(Long id, TaskRequest request, String currentUserEmail) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        User currentUser = userRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new RuntimeException("Current user not found"));

        // Authorization check
        boolean isCreator = task.getCreatedBy().getId().equals(currentUser.getId());
        boolean isAssignee = task.getAssignedTo() != null && 
                            task.getAssignedTo().getId().equals(currentUser.getId());
        boolean isAdmin = currentUser.getRole() == Role.ADMIN;

        if (!isCreator && !isAssignee && !isAdmin) {
            throw new RuntimeException("You are not authorized to update this task");
        }

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());

        if (request.getStatus() != null && !request.getStatus().trim().isEmpty()) {
            try {
                task.setStatus(TaskStatus.valueOf(request.getStatus().toUpperCase().trim()));
            } catch (IllegalArgumentException ignored) {
                // keep current status
            }
        }

        // Handle assignment (can be set to null to unassign)
        if (request.getAssignedTo() != null && request.getAssignedTo() > 0) {
            User assignedUser = userRepository.findById(request.getAssignedTo())
                    .orElseThrow(() -> new RuntimeException("Assigned user not found"));
            task.setAssignedTo(assignedUser);
        } else {
            // Unassign if assignedTo is null or 0
            task.setAssignedTo(null);
        }

        task.setUpdatedAt(LocalDateTime.now());

        Task savedTask = taskRepository.save(task);
        return mapToResponse(savedTask);
    }

    @Transactional
    public void deleteTask(Long id, String currentUserEmail) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        User currentUser = userRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new RuntimeException("Current user not found"));

        boolean isCreator = task.getCreatedBy().getId().equals(currentUser.getId());
        boolean isAdmin = currentUser.getRole() == Role.ADMIN;

        if (!isCreator && !isAdmin) {
            throw new RuntimeException("Only the creator or Admin can delete this task");
        }

        taskRepository.deleteById(id);
    }

    // Helper method
    private TaskResponse mapToResponse(Task task) {
        TaskResponse response = new TaskResponse();
        response.setId(task.getId());
        response.setTitle(task.getTitle());
        response.setDescription(task.getDescription());
        response.setStatus(task.getStatus() != null ? task.getStatus().name() : "TODO");
        response.setCreatedAt(task.getCreatedAt());

        if (task.getAssignedTo() != null) {
            TaskResponse.UserInfo assignedTo = new TaskResponse.UserInfo();
            assignedTo.setId(task.getAssignedTo().getId());
            assignedTo.setName(task.getAssignedTo().getName());
            assignedTo.setEmail(task.getAssignedTo().getEmail());
            response.setAssignedTo(assignedTo);
        }

        if (task.getCreatedBy() != null) {
            TaskResponse.UserInfo createdBy = new TaskResponse.UserInfo();
            createdBy.setId(task.getCreatedBy().getId());
            createdBy.setName(task.getCreatedBy().getName());
            createdBy.setEmail(task.getCreatedBy().getEmail());
            response.setCreatedBy(createdBy);
        }

        return response;
    }
}