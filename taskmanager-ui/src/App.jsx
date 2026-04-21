import { useState, useEffect, useCallback } from "react";
import taskApi from "./src/api/taskApi";
import TaskForm from "./src/components/TaskForm";
import TaskCard from "./src/components/TaskCard";
import FilterBar from "./src/components/FilterBar";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // 🔖 React Concept — useCallback
  // Memoizes the function so it doesn't get recreated
  // on every render. Safe to use as useEffect dependency.
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const res = activeFilter === "ALL"
        ? await taskApi.getAllTasks()
        : await taskApi.getTasksByStatus(activeFilter);

      // Our ApiResponse wrapper — data is in res.data.data
setTasks(res.data.data ?? []);
    } catch (err) {
 console.log("Fetch error:", err); // temporary, remove later
  setTasks([]);                     // ← add this line
  showToast("Failed to fetch tasks", "error");    } finally {
      setLoading(false);
    }
  }, [activeFilter]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    // 🔖 JS Concept — setTimeout (async Web API)
    // Auto-dismiss toast after 3 seconds.
    setTimeout(() => setToast(null), 3000);
  };

  const handleSubmit = async (formData) => {
    if (editingTask) {
      await taskApi.updateTask(editingTask.id, formData);
      showToast("Task updated successfully");
      setEditingTask(null);
    } else {
      await taskApi.createTask(formData);
      showToast("Task created successfully");
    }
    fetchTasks();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await taskApi.deleteTask(id);
      showToast("Task deleted successfully");
      fetchTasks();
    } catch {
      showToast("Failed to delete task", "error");
    }
  };

  return (
    <div className="app">

      {/* Toast Notification */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      )}

      <header className="header">
        <h1>Task Manager</h1>
        <p>Spring Boot + React</p>
      </header>

      <main className="main">
        <TaskForm
          onSubmit={handleSubmit}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        <div className="tasks-section">
          <FilterBar
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />

          {loading ? (
            <div className="loading">Loading tasks...</div>
          ): (tasks ?? []).length === 0 ? (

            <div className="empty">No tasks found. Add one above!</div>
          ) : (
            <div className="task-grid">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={setEditingTask}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;