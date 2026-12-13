const formatDueDate = (dateValue) => {
  if (!dateValue) return "No due date";

  return new Date(dateValue).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <button
        type="button"
        className="task-toggle"
        aria-label={task.completed ? "Mark as pending" : "Mark as complete"}
        onClick={() => onToggle(task)}
      >
        {task.completed ? "☑" : "☐"}
      </button>

      <div className="task-body">
        <div className="task-header-row">
          <h3>{task.title}</h3>
          <span className={`priority-badge ${task.priority.toLowerCase()}`}>{task.priority}</span>
        </div>

        {task.description ? <p>{task.description}</p> : null}

        <div className="task-meta">
          <span>Due: {formatDueDate(task.dueDate)}</span>
        </div>
      </div>

      <div className="task-actions">
        <button type="button" className="text-button" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button type="button" className="text-button danger-text" onClick={() => onDelete(task)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
