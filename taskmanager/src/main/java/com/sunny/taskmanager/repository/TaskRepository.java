package com.sunny.taskmanager.repository;

import com.sunny.taskmanager.entity.Task;
import com.sunny.taskmanager.entity.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

//DB queries (no SQL needed)
public interface TaskRepository extends JpaRepository<Task, Long> {

    //Spring auto-generates the SQL for these just by reading method names
    List<Task> findByStatus(TaskStatus status);
    List<Task> findByTitleContainingIgnoreCase(String keyword);

}
