import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Editor.css";
import ModernBrown from "../templates/ModernBrown";
import CreativeBlue from "../templates/CreativeBlue";
import MinimalWhite from "../templates/MinimalWhite";

const demoUserData = {
  name: "Richard Sanchez",
  tagline: "Social Media Manager",
  about: "Delivering Digital Growth through Strategic Social Media Marketing",
  skills: ["Content Strategy", "Analytics", "Community Management"],
  projects: [
    { title: "Campaign A", description: "Boosted engagement by 40%", link: "#" },
    { title: "Campaign B", description: "Grew followers by 25%", link: "#" }
  ],
  certificates: [
    { name: "Google Analytics Certified", issuer: "Google", date: "2023" },
    { name: "HubSpot Social Media", issuer: "HubSpot", date: "2024" }
  ],
  socialLinks: [
    { platform: "Twitter", url: "https://twitter.com/reallygreatsite" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/reallygreatsite" }
  ]
};

function Editor() {
  const { templateName } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(demoUserData);
  const [loading, setLoading] = useState(true);
  const [publicUrl, setPublicUrl] = useState(null);

  const templates = { ModernBrown, CreativeBlue, MinimalWhite };
  const TemplateComponent = templates[templateName];

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`http://localhost:5000/api/portfolio/${templateName}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data || demoUserData);
        } else {
          setUser(demoUserData);
        }
      } catch (err) {
        console.error("Error loading portfolio:", err);
        setUser(demoUserData);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, [templateName]);

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/portfolio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ ...user, templateId: templateName })
      });
      const data = await res.json();
      if (res.ok) {
        alert("Portfolio saved successfully!");
        navigate("/saved-portfolios");
      } else if (res.status === 401) {
        alert("Session expired. Please login again.");
        navigate("/login");
      } else {
        alert(`Failed to save portfolio: ${data.error}`);
      }
    } catch (err) {
      console.error("Error saving portfolio:", err);
      alert("Failed to save portfolio.");
    }
  };

  const handleReset = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/portfolio/${templateName}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data || demoUserData);
        alert(data ? "Reset to last saved version!" : "Reset to demo content!");
      } else {
        setUser(demoUserData);
        alert("Reset to demo content!");
      }
    } catch (err) {
      console.error("Error resetting portfolio:", err);
      setUser(demoUserData);
      alert("Reset to demo content!");
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("resume", file);

    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:5000/api/portfolio/upload/resume", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });
      const data = await res.json();
      if (res.ok) {
        setUser((prev) => ({ ...prev, resume: data.portfolio.resume }));
        alert("Resume uploaded!");
      } else {
        alert(data.error || "Failed to upload resume");
      }
    } catch (err) {
      console.error("Error uploading resume:", err);
      alert("Failed to upload resume.");
    }
  };

  const handleProjectImageUpload = async (e, projectIndex) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("image", file);
    formData.append("projectId", user.projects[projectIndex]._id || projectIndex);

    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:5000/api/portfolio/upload/project-image", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });
      const data = await res.json();
      if (res.ok) {
        const updatedProjects = [...user.projects];
        updatedProjects[projectIndex].image = data.portfolio.projects[projectIndex].image;
        setUser((prev) => ({ ...prev, projects: updatedProjects }));
        alert("Project image uploaded!");
      } else {
        alert(data.error || "Failed to upload project image");
      }
    } catch (err) {
      console.error("Error uploading project image:", err);
      alert("Failed to upload project image.");
    }
  };

  /*const handlePublish = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/portfolio/publish/${templateName}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setPublicUrl(data.publicUrl);
        alert("Portfolio published!");
      } else {
        alert(data.error || "Failed to publish portfolio");
      }
    } catch (err) {
      console.error("Error publishing portfolio:", err);
      alert("Failed to publish portfolio.");
    }
  };*/
  const handlePublish = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`http://localhost:5000/api/portfolio/publish/${templateName}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (res.ok) {
      setPublicUrl(data.publicUrl);
      alert("Portfolio published!");
    } else {
      alert(data.error || "Failed to publish portfolio");
    }
  } catch (err) {
    console.error("Error publishing portfolio:", err);
    alert("Failed to publish portfolio.");
  }
};

  if (loading) return <p>Loading...</p>;
  if (!TemplateComponent) return <h2>Template not found</h2>;

  return (
    <div className="editor-page" style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Editor – {templateName}</h2>
      {user && <TemplateComponent user={user} setUser={setUser} />}

      {/* Resume Upload */}
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <label>Upload Resume: </label>
        <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} />
        {user.resume && (
          <p style={{ marginTop: "10px" }}>
            Current Resume:{" "}
            <a href={`http://localhost:5000/uploads/${user.resume}`} target="_blank" rel="noopener noreferrer">
              View Resume
            </a>
          </p>
        )}
      </div>

      {/* Project Image Uploads */}
      <div style={{ marginTop: "20px" }}>
        <h3>Upload Project Images</h3>
        {user.projects.map((project, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <strong>{project.title}</strong>
            <input type="file" accept="image/*" onChange={(e) => handleProjectImageUpload(e, index)} />
            {project.image && (
              <div style={{ marginTop: "5px" }}>
                <img
                  src={`http://localhost:5000/uploads/${project.image}`}
                  alt={project.title}
                  style={{ maxWidth: "200px", border: "1px solid #ccc" }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
   
      {/* Centered buttons */}
      <div style={{ marginTop: "30px", display: "flex", justifyContent: "center", gap: "20px" }}>
        <button onClick={handleSave}>Save</button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={handlePublish}>Publish</button>
      </div>

      {/* Show public URL */}
      {publicUrl && (
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <h3>Your Public Portfolio Link:</h3>
          <a href={publicUrl} target="_blank" rel="noopener noreferrer">
            {publicUrl}
          </a>
        </div>
      )}
    </div>
  );
}

export default Editor;