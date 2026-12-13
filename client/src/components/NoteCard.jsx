const formatDate = (dateValue) => {
  if (!dateValue) return "No date";
  return new Date(dateValue).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const NoteCard = ({ note, onEdit, onPin, onArchive, onDelete, archiveMode = false }) => {
  const preview = note.content ? note.content.replace(/\s+/g, " ").slice(0, 110) : "No content yet.";

  return (
    <article className={`note-card ${note.pinned ? "pinned" : ""}`}>
      <div className="note-card-top">
        <div>
          <h3>{note.title || "Untitled Note"}</h3>
          <p className="muted">Updated {formatDate(note.updatedAt)}</p>
        </div>
        {note.pinned ? <span className="pin-badge">Pinned</span> : null}
      </div>

      <p className="note-preview">{preview}</p>

      <div className="card-actions">
        <button type="button" className="text-button" onClick={() => onEdit(note)}>
          Edit
        </button>
        <button type="button" className="text-button" onClick={() => onPin(note)}>
          {note.pinned ? "Unpin" : "Pin"}
        </button>
        <button type="button" className="text-button" onClick={() => onArchive(note)}>
          {archiveMode ? "Restore" : "Archive"}
        </button>
        <button type="button" className="text-button danger-text" onClick={() => onDelete(note)}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default NoteCard;
