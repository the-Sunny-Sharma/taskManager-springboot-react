// Status badge color mapping
const STATUS_STYLES = {
  TODO: { label: "Todo", className: "badge-todo" },
  IN_PROGRESS: { label: "In Progress", className: "badge-progress" },
  DONE: { label: "Done", className: "badge-done" },
};

function TaskCard({ task, onEdit, onDelete }) {
  const status = STATUS_STYLES[task.status];

  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`badge ${status.className}`}>{status.label}</span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-card-footer">
        <span className="task-date">
          {/* 🔖 JS Concept — Date formatting
              toLocaleDateString() formats date based on locale.
              Java sends LocalDateTime as ISO string from Jackson. */}
          {new Date(task.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </span>

        <div className="task-actions">
          <button className="btn-edit" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button className="btn-delete" onClick={() => onDelete(task.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;