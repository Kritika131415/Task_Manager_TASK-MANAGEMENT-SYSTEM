package com.raina.taskmanagement.repository;

import com.raina.taskmanagement.entity.Task;
import com.raina.taskmanagement.entity.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByStatus(TaskStatus status);

    List<Task> findByAssignedToId(Long userId);

    List<Task> findByCreatedById(Long userId);

    // Optional: Helpful queries for your dashboard
    List<Task> findByAssignedToIdAndStatus(Long userId, TaskStatus status);
}