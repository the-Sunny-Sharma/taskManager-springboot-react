import axios from "axios";

const api = axios.create({
    baseURL : "http://localhost:8080/api",
});

//All task-related API calls in one place
const taskApi = {

    getAllTasks: () => 
        api.get("/tasks"),

    getTasksByStatus: (status) => 
        api.get(`/tasks/status/${status}`),

    createTask: (taskData) => 
        api.post("/tasks", taskData),

    updateTask: (id, taskData) => 
        api.put(`/tasks/${id}`, taskData),

    deleteTask: (id) => 
        api.delete(`/tasks/${id}`),
};

export default taskApi;





