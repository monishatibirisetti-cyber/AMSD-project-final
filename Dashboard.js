import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [publishedTemplates, setPublishedTemplates] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // ✅ Load user info from localStorage
    const storedUser = localStorage.getItem("userData");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser({
        name: "Guest",
        email: "Not provided",
        gender: "Not provided",
        location: "Not provided",
        memberSince: "Not available",
      });
    }

    // ✅ Fetch published templates
    fetch("http://localhost:5000/api/templates/published/all", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => setPublishedTemplates(data.templates || []))
      .catch((err) => console.error(err));
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Welcome back, {user.name}!</h2>
        <p>Role: {user.role || "User"}</p>
      </div>

      <div className="account-details">
        <h3>Account Details</h3>
        <p><strong>Username:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Gender:</strong> {user.gender || "Not provided"}</p>
        <p><strong>Location:</strong> {user.location || "Not provided"}</p>
        <p><strong>Member Since:</strong> {user.memberSince || "Not available"}</p>
      </div>

      
    </div>
  );
}

export default Dashboard;