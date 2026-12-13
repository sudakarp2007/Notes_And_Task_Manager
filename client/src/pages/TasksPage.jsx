import { useEffect, useMemo, useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import SearchBar from "../components/SearchBar";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import api from "../services/api";

const priorityOrder = {
  High: 3,
  Medium: 2,
  Low: 1,
};

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [dialog, setDialog] = useState(null);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/tasks");
      setTasks(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...tasks]
      .filter((task) => {
        const matchesSearch =
          !query || `${task.title} ${task.description}`.toLowerCase().includes(query);

        const matchesStatus =
          statusFilter === "all" ||
          (statusFilter === "pending" && !task.completed) ||
          (statusFilter === "completed" && task.completed);

        const matchesPriority =
          priorityFilter === "all" || task.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
      })
      .sort((a, b) => {
        switch (sortOrder) {
          case "oldest":
            return new Date(a.createdAt) - new Date(b.createdAt);
          case "dueDate":
            return new Date(a.dueDate || "9999-12-31") - new Date(b.dueDate || "9999-12-31");
          case "priority":
            return priorityOrder[b.priority] - priorityOrder[a.priority];
          case "newest":
          default:
            return new Date(b.createdAt) - new Date(a.createdAt);
        }
      });
  }, [tasks, search, statusFilter, priorityFilter, sortOrder]);

  const saveTask = async (payload) => {
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, payload);
      } else {
        await api.post("/tasks", payload);
      }

      setFormOpen(false);
      setEditingTask(null);
      await loadTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const toggleComplete = async (task) => {
    try {
      await api.patch(`/tasks/${task._id}/complete`);
      await loadTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (task) => {
    try {
      await api.delete(`/tasks/${task._id}`);
      setDialog(null);
      await loadTasks();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Tasks</p>
          <h1>Tasks</h1>
        </div>
        <button type="button" className="primary-button" onClick={() => {
          setEditingTask(null);
          setFormOpen(true);
        }}>
          + New Task
        </button>
      </header>

      <div className="task-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search tasks..." />

        <div className="toolbar-group">
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>

          <select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}>
            <option value="all">All priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="dueDate">Due Date</option>
            <option value="priority">Priority</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="page-state">Loading tasks...</div>
      ) : filteredTasks.length ? (
        <div className="task-list">
          {filteredTasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onToggle={toggleComplete}
              onEdit={(taskToEdit) => {
                setEditingTask(taskToEdit);
                setFormOpen(true);
              }}
              onDelete={(taskToDelete) => setDialog({ task: taskToDelete })}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title={tasks.length ? "No tasks found." : "No tasks yet. Create a task and stay organized."}
          description={tasks.length ? "Adjust your filters or create a new task." : "Plan your day and keep your goals in motion."}
          actionLabel={tasks.length ? "" : "+ New Task"}
          onAction={tasks.length ? undefined : () => {
            setEditingTask(null);
            setFormOpen(true);
          }}
        />
      )}

      {formOpen ? (
        <TaskForm
          task={editingTask}
          onClose={() => {
            setFormOpen(false);
            setEditingTask(null);
          }}
          onSave={saveTask}
        />
      ) : null}

      {dialog ? (
        <ConfirmDialog
          title="Delete this task? This action cannot be undone."
          message="This task will be permanently removed from your account."
          onClose={() => setDialog(null)}
          onConfirm={() => handleDelete(dialog.task)}
        />
      ) : null}
    </div>
  );
};

export default TasksPage;
