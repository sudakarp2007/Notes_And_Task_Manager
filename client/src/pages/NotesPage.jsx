import { useEffect, useMemo, useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import NoteCard from "../components/NoteCard";
import NoteEditor from "../components/NoteEditor";
import SearchBar from "../components/SearchBar";
import api from "../services/api";

const NotesPage = () => {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [dialog, setDialog] = useState(null);

  const loadNotes = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/notes");
      setNotes(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const filteredNotes = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...notes]
      .filter((note) => {
        if (!query) return true;
        const text = `${note.title || ""} ${note.content || ""}`.toLowerCase();
        return text.includes(query);
      })
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return Number(b.pinned) - Number(a.pinned);
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      });
  }, [notes, search]);

  const openNewNote = () => {
    setSelectedNote(null);
    setEditorOpen(true);
  };

  const openEditNote = (note) => {
    setSelectedNote(note);
    setEditorOpen(true);
  };

  const saveNote = async (payload) => {
    try {
      if (selectedNote) {
        await api.put(`/notes/${selectedNote._id}`, payload);
      } else {
        await api.post("/notes", payload);
      }

      setEditorOpen(false);
      setSelectedNote(null);
      await loadNotes();
    } catch (error) {
      console.error(error);
    }
  };

  const handlePinToggle = async (note) => {
    try {
      await api.patch(`/notes/${note._id}/pin`);
      await loadNotes();
    } catch (error) {
      console.error(error);
    }
  };

  const handleArchiveToggle = async (note) => {
    try {
      await api.patch(`/notes/${note._id}/archive`, { archived: !note.archived });
      await loadNotes();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (note) => {
    try {
      await api.delete(`/notes/${note._id}`);
      setDialog(null);
      await loadNotes();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Notes</p>
          <h1>Notes</h1>
        </div>
        <button type="button" className="primary-button" onClick={openNewNote}>
          + New Note
        </button>
      </header>

      <div className="control-row">
        <SearchBar value={search} onChange={setSearch} placeholder="Search notes..." />
      </div>

      {loading ? (
        <div className="page-state">Loading notes...</div>
      ) : filteredNotes.length ? (
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onEdit={openEditNote}
              onPin={handlePinToggle}
              onArchive={() => {
                if (note.archived) {
                  handleArchiveToggle(note);
                  return;
                }
                setDialog({ action: "archive", note });
              }}
              onDelete={(noteToDelete) => setDialog({ action: "delete", note: noteToDelete })}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title={notes.length ? "No notes found." : "No notes yet. Create your first note to get started."}
          description={notes.length ? "Try a different keyword or create a new note." : "Capture ideas and important thoughts in one place."}
          actionLabel={notes.length ? "" : "+ New Note"}
          onAction={notes.length ? undefined : openNewNote}
        />
      )}

      {editorOpen ? <NoteEditor note={selectedNote} onClose={() => setEditorOpen(false)} onSave={saveNote} /> : null}

      {dialog ? (
        <ConfirmDialog
          title={dialog.action === "delete" ? "Delete this note? This action cannot be undone." : "Archive this note?"}
          message={dialog.action === "delete" ? "This note will be permanently removed from your account." : "The note will be moved to the Archived section."}
          confirmLabel={dialog.action === "delete" ? "Delete" : "Archive"}
          onClose={() => setDialog(null)}
          onConfirm={() => {
            if (dialog.action === "delete") {
              handleDelete(dialog.note);
            } else {
              handleArchiveToggle(dialog.note);
              setDialog(null);
            }
          }}
        />
      ) : null}
    </div>
  );
};

export default NotesPage;
