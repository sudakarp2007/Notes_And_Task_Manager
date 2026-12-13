const Task = require("../models/Task");

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user._id }).sort({ createdAt: -1, updatedAt: -1 });
    return res.status(200).json(tasks);
  } catch (error) {
    return res.status(500).json({ message: "Unable to load your tasks. Please try again." });
  }
};

const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    if (task.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to view this task." });
    }

    return res.status(200).json(task);
  } catch (error) {
    return res.status(500).json({ message: "Unable to load this task." });
  }
};

const createTask = async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Task title is required." });
    }

    const task = await Task.create({
      userId: req.user._id,
      title: title.trim(),
      description: description || "",
      priority: priority || "Medium",
      dueDate: dueDate || null,
      completed: Boolean(req.body.completed),
    });

    return res.status(201).json(task);
  } catch (error) {
    return res.status(500).json({ message: "Unable to create your task. Please try again." });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    if (task.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to update this task." });
    }

    if (req.body.title !== undefined && !req.body.title.trim()) {
      return res.status(400).json({ message: "Task title cannot be empty." });
    }

    task.title = req.body.title !== undefined ? req.body.title.trim() : task.title;
    task.description = req.body.description !== undefined ? req.body.description : task.description;
    task.priority = req.body.priority || task.priority;
    task.dueDate = req.body.dueDate !== undefined ? req.body.dueDate : task.dueDate;

    if (typeof req.body.completed === "boolean") {
      task.completed = req.body.completed;
    }

    await task.save();
    return res.status(200).json(task);
  } catch (error) {
    return res.status(500).json({ message: "Unable to update this task. Please try again." });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    if (task.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to delete this task." });
    }

    await task.deleteOne();
    return res.status(200).json({ message: "Task deleted." });
  } catch (error) {
    return res.status(500).json({ message: "Unable to delete this task. Please try again." });
  }
};

const toggleComplete = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    if (task.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to update this task." });
    }

    task.completed = !task.completed;
    await task.save();
    return res.status(200).json(task);
  } catch (error) {
    return res.status(500).json({ message: "Unable to update this task." });
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  toggleComplete,
};
