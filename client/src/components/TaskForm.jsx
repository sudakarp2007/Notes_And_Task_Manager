import { useEffect, useState } from "react";

const defaultTask = {
  title: "",
  description: "",
  priority: "Medium",
  dueDate: "",
};

const TaskForm = ({ task, onClose, onSave }) => {
  const [formData, setFormData] = useState(task || defaultTask);

  useEffect(() => {
    setFormData(task || defaultTask);
  }, [task]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.title || !formData.title.trim()) {
      return;
    }

    onSave({
      title: formData.title.trim(),
      description: formData.description || "",
      priority: formData.priority || "Medium",
      dueDate: formData.dueDate || "",
    });
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="task-form-card" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="editor-header">
            <div>
              <p className="eyebrow">{task ? "Edit task" : "New task"}</p>
              <h3>{task ? "Update task" : "Add a task"}</h3>
            </div>
          </div>

          <label className="field-label" htmlFor="task-title">
            Task Title
          </label>
          <input
            id="task-title"
            className="text-input"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter task title"
          />

          <label className="field-label" htmlFor="task-description">
            Description
          </label>
          <textarea
            id="task-description"
            className="textarea-input small"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Add more details"
          />

          <div className="task-form-grid">
            <div>
              <label className="field-label" htmlFor="task-priority">
                Priority
              </label>
              <select
                id="task-priority"
                className="select-input"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label className="field-label" htmlFor="task-due-date">
                Due Date
              </label>
              <input
                id="task-due-date"
                className="text-input"
                name="dueDate"
                type="date"
                value={formData.dueDate || ""}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="dialog-actions">
            <button type="button" className="secondary-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-button">
              {task ? "Save task" : "Add task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
