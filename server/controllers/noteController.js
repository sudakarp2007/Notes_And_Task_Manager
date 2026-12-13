const Note = require("../models/Note");

const getNotes = async (req, res) => {
  try {
    const { archived } = req.query;
    const query = { userId: req.user._id };

    if (archived === "true") {
      query.archived = true;
    } else {
      query.archived = false;
    }

    const notes = await Note.find(query).sort({ pinned: -1, updatedAt: -1 });
    return res.status(200).json(notes);
  } catch (error) {
    return res.status(500).json({ message: "Unable to load your notes. Please try again." });
  }
};

const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found." });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to view this note." });
    }

    return res.status(200).json(note);
  } catch (error) {
    return res.status(500).json({ message: "Unable to load this note." });
  }
};

const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const trimmedTitle = title && title.trim() ? title.trim() : "Untitled Note";

    const note = await Note.create({
      userId: req.user._id,
      title: trimmedTitle,
      content: content || "",
      pinned: Boolean(req.body.pinned),
      archived: Boolean(req.body.archived),
    });

    return res.status(201).json(note);
  } catch (error) {
    return res.status(500).json({ message: "Unable to create your note. Please try again." });
  }
};

const updateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found." });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to update this note." });
    }

    const nextTitle = req.body.title && req.body.title.trim() ? req.body.title.trim() : "Untitled Note";
    const nextContent = typeof req.body.content === "string" ? req.body.content : note.content;

    note.title = nextTitle;
    note.content = nextContent;

    if (typeof req.body.pinned === "boolean") {
      note.pinned = req.body.pinned;
    }

    if (typeof req.body.archived === "boolean") {
      note.archived = req.body.archived;
    }

    await note.save();
    return res.status(200).json(note);
  } catch (error) {
    return res.status(500).json({ message: "Unable to save this note. Please try again." });
  }
};

const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found." });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to delete this note." });
    }

    await note.deleteOne();
    return res.status(200).json({ message: "Note deleted." });
  } catch (error) {
    return res.status(500).json({ message: "Unable to delete this note. Please try again." });
  }
};

const togglePin = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found." });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to modify this note." });
    }

    note.pinned = !note.pinned;
    await note.save();
    return res.status(200).json(note);
  } catch (error) {
    return res.status(500).json({ message: "Unable to update this note." });
  }
};

const toggleArchive = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found." });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to modify this note." });
    }

    note.archived = req.body.archived !== undefined ? Boolean(req.body.archived) : !note.archived;
    await note.save();
    return res.status(200).json(note);
  } catch (error) {
    return res.status(500).json({ message: "Unable to archive this note." });
  }
};

module.exports = {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  togglePin,
  toggleArchive,
};
