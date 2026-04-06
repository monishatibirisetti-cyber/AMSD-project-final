// src/components/UserManagement.js
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AdminPanel.css";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [adding, setAdding] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "user", password: "" });

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/users", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []);

  const deleteUser = async (id) => {
    await fetch(`http://localhost:5000/api/admin/users/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    setUsers(users.filter((u) => u._id !== id));
  };

  const saveUser = async () => {
    const res = await fetch("http://localhost:5000/api/admin/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(newUser),
    });
    if (res.ok) {
      const data = await res.json();
      setUsers([...users, data]);
      setNewUser({ name: "", email: "", role: "user", password: "" });
      setAdding(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Management</h2>

      <table className="admin-table">
        <thead>
          <tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {Array.isArray(users) && users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <button className="admin-btn delete" onClick={() => deleteUser(u._id)}>Delete</button>
              </td>
            </tr>
          ))}

          {adding && (
            <tr>
              <td><input value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} /></td>
              <td><input value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} /></td>
              <td>
                <select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
              <td>
                <input type="password" placeholder="Password" value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} />
                <button className="admin-btn add" onClick={saveUser}>Save</button>
                <button className="admin-btn delete" onClick={() => setAdding(false)}>Cancel</button>
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {!adding && (
        <button className="admin-btn add" onClick={() => setAdding(true)}>Add User</button>
      )}

      <div style={{ marginTop: "20px" }}>
        <Link to="/admin" className="admin-link">Back to Admin Panel</Link>
      </div>
    </div>
  );
}

export default UserManagement;