import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: "⌂" },
  { label: "Notes", path: "/notes", icon: "✎" },
  { label: "Tasks", path: "/tasks", icon: "✓" },
  { label: "Archived", path: "/archived", icon: "▣" },
];

const Sidebar = ({ user, onLogout }) => {
  const initials = (user?.name || "User")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <aside className="sidebar">
      <div className="brand-block">
        <div className="brand-mark">N</div>
        <div>
          <p className="eyebrow">Workspace</p>
          <h2>Notes & Tasks</h2>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          >
            <span aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="profile-card">
          <div className="avatar-circle">{initials}</div>
          <div>
            <strong>{user?.name || "User"}</strong>
            <span>{user?.email || "Personal"}</span>
          </div>
        </div>

        <button type="button" className="sidebar-action secondary">
          Settings
        </button>
        <button type="button" className="sidebar-action danger" onClick={onLogout}>
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
