import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "./layout.css";
import Footer from "./Footer";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
  <div className="layout">

    {sidebarOpen && (
      <div
        className="overlay"
        onClick={() => setSidebarOpen(false)}
      ></div>
    )}

    <Sidebar
    open={sidebarOpen}
    user={user}
    closeSidebar={() => setSidebarOpen(false)}
/>
    <div className="main">

  <Navbar toggleSidebar={toggleSidebar} />

  <div className="content">
    <Outlet />
  </div>

  <Footer />

</div>

  </div>
);
};

export default Layout;