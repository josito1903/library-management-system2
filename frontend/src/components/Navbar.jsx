import React from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import "./layout.css";

const Navbar = ({ toggleSidebar }) => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (err) {
      console.log(err);
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <header className="navbar">

      {/* Left */}
      <div className="navbar-left">

        <button
          className="menu-btn"
          onClick={toggleSidebar}
        >
          ☰
        </button>

        <h2>Library Management System</h2>

      </div>

      {/* Right */}
      <div className="navbar-right">

        <button className="notification-btn">
          🔔
        </button>

        <div className="avatar">
          {user.fullName?.charAt(0).toUpperCase()}
        </div>

        <span className="username">
          {user.fullName}
        </span>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </header>
  );
};

export default Navbar;