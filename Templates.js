// src/pages/Templates.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Templates.css";

function Templates() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/templates"); // backend route
        const data = await res.json();
        setTemplates(data.templates || []);
      } catch (err) {
        console.error("Error fetching templates:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTemplates();
  }, []);

  const formatName = (name) => name.replace(/\s+/g, "");

  const handlePreview = (name) => {
    navigate(`/preview/${formatName(name)}`);
  };

  const handleSelect = (name) => {
    localStorage.setItem("selectedTemplate", formatName(name));
    alert("Template selected successfully!");
    navigate(`/editor/${formatName(name)}`);
  };

  if (loading) return <p>Loading templates...</p>;

  // Map template names to correct image paths
  const getThumbnail = (name) => {
    switch (name) {
      case "Modern Brown":
        return "/images/templates/modern-brown.png";
      case "Creative Blue":
        return "/images/templates/creative-blue.png";
      case "Minimal White":
        return "/images/templates/minimal-white.png";
      default:
        return "/images/templates/default.png";
    }
  };

  return (
    <div className="templates-page">
      <h2>Select a Portfolio Template</h2>
      <div className="templates-grid">
        {templates.length === 0 ? (
          <p>No templates available.</p>
        ) : (
          templates.map((tpl) => (
            <div key={tpl._id} className="template-card">
              <img
                src={getThumbnail(tpl.name)}
                alt={tpl.name}
                className="thumbnail"
              />
              <h3>{tpl.name}</h3>
              <p>{tpl.description}</p>
              <div className="card-actions">
                <button onClick={() => handlePreview(tpl.name)}>Preview</button>
                <button onClick={() => handleSelect(tpl.name)}>Select</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Templates;