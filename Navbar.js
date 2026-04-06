import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role"); // ✅ check role stored at login
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="site-name">Portfolio</h1>
      </div>

      <div className="navbar-right">
        <Link to="/">Home</Link>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/templates">Templates</Link> {/* ✅ always visible */}

        {/* ✅ Show Admin link only if logged-in user is admin */}
        {role === "admin" && (
          <Link to="/admin">Admin</Link>
        )}

        {/* Profile logo styled as circular avatar */}
        <div className="profile-dropdown">
          <div
            className="profile-logo"
            onClick={() => setOpen(!open)}
          >
            👤
          </div>
          {open && (
            <div className="dropdown-content">
              <Link to="/dashboard" onClick={() => setOpen(false)}>My Dashboard</Link>
              <Link to="/edit-profile" onClick={() => setOpen(false)}>Edit Profile</Link>
              <Link to="/templates" onClick={() => setOpen(false)}>Templates</Link>
              <Link to="/saved-portfolios" onClick={() => setOpen(false)}>Saved Portfolios</Link>
              {/* ✅ Admin option inside dropdown too */}
              {role === "admin" && (
                <Link to="/admin" onClick={() => setOpen(false)}>Admin Panel</Link>
              )}
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;