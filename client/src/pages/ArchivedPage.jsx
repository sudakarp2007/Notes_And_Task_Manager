import { useEffect, useMemo, useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";
import api from "../services/api";

const ArchivedPage = () => {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [dialog, setDialog] = useState(null);

  const loadArchivedNotes = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/notes?archived=true");
      setNotes(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadArchivedNotes();
  }, []);

  const filteredNotes = useMemo(() => {
    const query = search.trim().toLowerCase();

    return notes.filter((note) => {
      if (!query) return true;
      const text = `${note.title || ""} ${note.content || ""}`.toLowerCase();
      return text.includes(query);
    });
  }, [notes, search]);

  const handleRestore = async (note) => {
    try {
      await api.patch(`/notes/${note._id}/archive`, { archived: false });
      await loadArchivedNotes();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (note) => {
    try {
      await api.delete(`/notes/${note._id}`);
      setDialog(null);
      await loadArchivedNotes();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Archive</p>
          <h1>Archived</h1>
        </div>
      </header>

      <div className="control-row">
        <SearchBar value={search} onChange={setSearch} placeholder="Search archived notes..." />
      </div>

      {loading ? (
        <div className="page-state">Loading archived notes...</div>
      ) : filteredNotes.length ? (
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              archiveMode
              onEdit={() => handleRestore(note)}
              onPin={() => {}}
              onArchive={handleRestore}
              onDelete={(noteToDelete) => setDialog({ note: noteToDelete })}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title={notes.length ? "No archived notes found." : "You have no archived notes."}
          description={notes.length ? "Try another search term." : "Archived notes will appear here."}
        />
      )}

      {dialog ? (
        <ConfirmDialog
          title="Delete this note? This action cannot be undone."
          message="This note will be permanently removed from your account."
          onClose={() => setDialog(null)}
          onConfirm={() => handleDelete(dialog.note)}
        />
      ) : null}
    </div>
  );
};

export default ArchivedPage;
