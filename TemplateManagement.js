// src/components/TemplateManagement.js
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AdminPanel.css";

function TemplateManagement() {
  const [templates, setTemplates] = useState([]);
  const [adding, setAdding] = useState(false);
  const [newTemplate, setNewTemplate] = useState({ name: "", description: "" });

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/templates", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => setTemplates(data))
      .catch((err) => console.error(err));
  }, []);

  const deleteTemplate = async (id) => {
    await fetch(`http://localhost:5000/api/admin/templates/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    setTemplates(templates.filter((t) => t._id !== id));
  };

  const saveTemplate = async () => {
    const res = await fetch("http://localhost:5000/api/admin/templates", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(newTemplate),
    });
    if (res.ok) {
      const data = await res.json();
      setTemplates([...templates, data]);
      setNewTemplate({ name: "", description: "" });
      setAdding(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Template Management</h2>

      <table className="admin-table">
        <thead>
          <tr><th>Name</th><th>Description</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {Array.isArray(templates) && templates.map((t) => (
            <tr key={t._id}>
              <td>{t.name}</td>
              <td>{t.description}</td>
              <td>
                <button className="admin-btn delete" onClick={() => deleteTemplate(t._id)}>Delete</button>
              </td>
            </tr>
          ))}

          {adding && (
            <tr>
              <td><input value={newTemplate.name} onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })} /></td>
              <td><input value={newTemplate.description} onChange={(e) => setNewTemplate({ ...newTemplate, description: e.target.value })} /></td>
              <td>
                <button className="admin-btn add" onClick={saveTemplate}>Save</button>
                <button className="admin-btn delete" onClick={() => setAdding(false)}>Cancel</button>
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {!adding && (
        <button className="admin-btn add" onClick={() => setAdding(true)}>Add Template</button>
      )}

      <div style={{ marginTop: "20px" }}>
        <Link to="/admin" className="admin-link">Back to Admin Panel</Link>
      </div>
    </div>
  );
}

export default TemplateManagement;