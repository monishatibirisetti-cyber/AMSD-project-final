// src/components/AdminDashboard.js
import React from "react";
import { Link } from "react-router-dom";
import "./AdminPanel.css";   // ✅ import your CSS styles

function AdminDashboard() {
  return (
    <div className="admin-panel">
      <h1>Admin Panel</h1>
      <div className="admin-links">
        <Link to="/admin/users" className="admin-link">
          User Management
        </Link>
        <Link to="/admin/templates" className="admin-link">
          Template Management
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboard;