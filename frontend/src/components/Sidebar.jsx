import React from "react";
import { NavLink } from "react-router-dom";
import "./layout.css";

const Sidebar = ({ open, user, closeSidebar }) => {
  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>

      {/* Logo */}
      <div className="sidebar-header">
        <h2>📚 LibraryMS</h2>

        <p className="sidebar-role">
          {user?.role || "Member"}
        </p>
      </div>

      {/* Menu */}
      <nav className="sidebar-menu">

        <NavLink to="/dashboard" onClick={closeSidebar}>
          🏠 Dashboard
        </NavLink>

        <NavLink to="/books" onClick={closeSidebar}>
          📚 Books
        </NavLink>

        <NavLink to="/my-borrows" onClick={closeSidebar}>
          📖 My Borrows
        </NavLink>

        <NavLink to="/notifications" onClick={closeSidebar}>
          🔔 Notifications
        </NavLink>

        <NavLink to="/profile" onClick={closeSidebar}>
          👤 Profile
        </NavLink>

        {(user?.role === "admin" || user?.role === "librarian") && (
          <>
            <hr />

            <p className="menu-title">ADMIN PANEL</p>

            <NavLink to="/admin" onClick={closeSidebar}>
              📊 Dashboard
            </NavLink>

            <NavLink to="/admin/books" onClick={closeSidebar}>
              📚 Manage Books
            </NavLink>

            <NavLink to="/admin/users" onClick={closeSidebar}>
              👥 Users
            </NavLink>

            <NavLink to="/admin/borrows" onClick={closeSidebar}>
              📋 Borrow Records
            </NavLink>
          </>
        )}

      </nav>

    </aside>
  );
};

export default Sidebar;