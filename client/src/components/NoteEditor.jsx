import { useEffect, useState } from "react";

const NoteEditor = ({ note, onClose, onSave }) => {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [saveState, setSaveState] = useState("idle");

  useEffect(() => {
    setTitle(note?.title || "");
    setContent(note?.content || "");
    setSaveState("idle");
  }, [note]);

  useEffect(() => {
    if (!note) {
      setSaveState("saved");
      return;
    }

    const hasChanged =
      title !== (note.title || "") || content !== (note.content || "");

    if (!hasChanged) {
      setSaveState("saved");
      return;
    }

    setSaveState("saving");
    const timeout = setTimeout(() => setSaveState("saved"), 350);
    return () => clearTimeout(timeout);
  }, [title, content, note]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave({
      title: title.trim() || "Untitled Note",
      content,
    });
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="note-editor" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="editor-header">
            <div>
              <p className="eyebrow">{note ? "Edit note" : "New note"}</p>
              <h3>{note ? "Update note" : "Create a note"}</h3>
            </div>
            <span className="save-indicator">{saveState === "saving" ? "Saving..." : "Saved"}</span>
          </div>

          <label className="field-label" htmlFor="note-title">
            Title
          </label>
          <input
            id="note-title"
            className="text-input"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Untitled Note"
          />

          <label className="field-label" htmlFor="note-content">
            Content
          </label>
          <textarea
            id="note-content"
            className="textarea-input"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Write your thoughts..."
          />

          <div className="dialog-actions">
            <button type="button" className="secondary-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-button">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteEditor;
