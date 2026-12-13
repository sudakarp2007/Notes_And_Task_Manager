import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SummaryCard from "../components/SummaryCard";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

const DashboardPage = () => {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [notesResponse, tasksResponse] = await Promise.all([
          api.get("/notes"),
          api.get("/tasks"),
        ]);

        setNotes(notesResponse.data);
        setTasks(tasksResponse.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const totalNotes = notes.length;
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = tasks.filter((task) => !task.completed).length;

  const todayTasks = useMemo(() => {
    const today = new Date();
    return tasks.filter((task) => {
      if (!task.dueDate || task.completed) return false;
      const parsed = new Date(task.dueDate);
      return parsed.toDateString() === today.toDateString();
    });
  }, [tasks]);

  const recentNotes = useMemo(() => {
    return [...notes]
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      .slice(0, 3);
  }, [notes]);

  if (loading) {
    return <div className="page-state">Loading dashboard...</div>;
  }

  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>
            {getGreeting()}, {user?.name?.split(" ")[0] || "there"}
          </h1>
        </div>
      </header>

      <div className="summary-grid">
        <SummaryCard label="Total Notes" value={totalNotes} accent="blue" />
        <SummaryCard label="Total Tasks" value={totalTasks} accent="violet" />
        <SummaryCard label="Completed Tasks" value={completedTasks} accent="green" />
        <SummaryCard label="Pending Tasks" value={pendingTasks} accent="amber" />
      </div>

      <div className="dashboard-grid">
        <section className="panel-card full-height">
          <div className="panel-header-row">
            <h2>Today&apos;s Tasks</h2>
            <Link to="/tasks">View all</Link>
          </div>

          {todayTasks.length ? (
            <div className="stack-list">
              {todayTasks.map((task) => (
                <div key={task._id} className="mini-list-item">
                  <span className="dot-status" />
                  <div>
                    <strong>{task.title}</strong>
                    <small>{task.priority} priority</small>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="placeholder-text">No tasks due today.</p>
          )}
        </section>

        <section className="panel-card full-height">
          <div className="panel-header-row">
            <h2>Recent Notes</h2>
            <Link to="/notes">Open notes</Link>
          </div>

          {recentNotes.length ? (
            <div className="stack-list">
              {recentNotes.map((note) => (
                <div key={note._id} className="mini-list-item note-item">
                  <div>
                    <strong>{note.title || "Untitled Note"}</strong>
                    <small>{new Date(note.updatedAt).toLocaleDateString()}</small>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="placeholder-text">No recent notes yet.</p>
          )}
        </section>
      </div>
    </div>
  );
};

export default DashboardPage;
