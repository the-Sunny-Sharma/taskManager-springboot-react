package com.sunny.taskmanager.controller;

//REST endpoints

import com.sunny.taskmanager.dto.ApiResponse;
import com.sunny.taskmanager.dto.TaskRequest;
import com.sunny.taskmanager.entity.Task;
import com.sunny.taskmanager.entity.TaskStatus;
import com.sunny.taskmanager.service.TaskService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {

    public final TaskService taskService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Task>>> getAllTasks(){
        List<Task> tasks = taskService.getAllTasks();
        return ResponseEntity.ok(ApiResponse.success("Tasks fetched successfully", tasks));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Task>> getTaskById(@PathVariable Long id){
        return ResponseEntity.ok(
                ApiResponse.success("Task fetched successfully",taskService.getTaskById(id))
                );
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<ApiResponse<List<Task>>> getTaskByStatus(@PathVariable TaskStatus status){
        return ResponseEntity.ok(
                ApiResponse.success("Tasks fetched successfully", taskService.getTaskByStatus(status))
        );
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Task>> createTask(@Valid @RequestBody TaskRequest request){
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Task created successfully", taskService.createTask(request)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Task>> updateTask(@PathVariable Long id, @Valid @RequestBody TaskRequest request){
        return ResponseEntity.ok(ApiResponse.success("Task updated successfully", taskService.updateTask(id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTask(@PathVariable Long id){
        taskService.deleteTask(id);
//        return ResponseEntity.noContent().build();
        return ResponseEntity.ok(ApiResponse.success("Task deleted successfully"));
    }
}
