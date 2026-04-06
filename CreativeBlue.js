import React from "react";
import "./CreativeBlue.css";

function CreativeBlue({ user, setUser, readOnly = false }) {
  const handleChange = (field, value) => {
    if (readOnly) return;
    setUser({ ...user, [field]: value });
  };

  const handleArrayChange = (field, index, value, subField) => {
    if (readOnly) return;
    const updated = [...user[field]];
    if (subField) {
      updated[index][subField] = value;
    } else {
      updated[index] = value;
    }
    setUser({ ...user, [field]: updated });
  };

  return (
    <div className="creative-blue">
      <header className="cb-header">
        <h1
          contentEditable={!readOnly}
          suppressContentEditableWarning
          onBlur={(e) => !readOnly && handleChange("name", e.target.innerText)}
        >
          {user?.name}
        </h1>
        <p
          className="cb-tagline"
          contentEditable={!readOnly}
          suppressContentEditableWarning
          onBlur={(e) => !readOnly && handleChange("tagline", e.target.innerText)}
        >
          {user?.tagline}
        </p>
      </header>

      <section className="cb-section cb-about">
        <h2>About Me</h2>
        <p
          contentEditable={!readOnly}
          suppressContentEditableWarning
          onBlur={(e) => !readOnly && handleChange("about", e.target.innerText)}
        >
          {user?.about}
        </p>
      </section>

      <section className="cb-section cb-skills">
        <h2>Skills</h2>
        <div className="cb-skill-tags">
          {user?.skills?.map((skill, i) =>
            readOnly ? (
              <span key={i} className="cb-tag">{skill}</span>
            ) : (
              <span
                key={i}
                className="cb-tag"
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => handleArrayChange("skills", i, e.target.innerText)}
              >
                {skill}
              </span>
            )
          )}
        </div>
      </section>

      <section className="cb-section cb-projects">
        <h2>Projects</h2>
        <div className="cb-project-grid">
          {user?.projects?.map((proj, i) => (
            <div key={i} className="cb-card">
              <h3
                contentEditable={!readOnly}
                suppressContentEditableWarning
                onBlur={(e) =>
                  !readOnly && handleArrayChange("projects", i, e.target.innerText, "title")
                }
              >
                {proj.title}
              </h3>
              <p
                contentEditable={!readOnly}
                suppressContentEditableWarning
                onBlur={(e) =>
                  !readOnly && handleArrayChange("projects", i, e.target.innerText, "description")
                }
              >
                {proj.description}
              </p>
              <span
                contentEditable={!readOnly}
                suppressContentEditableWarning
                onBlur={(e) =>
                  !readOnly && handleArrayChange("projects", i, e.target.innerText, "link")
                }
              >
                {proj.link}
              </span>

              {/* ✅ Project image inside template */}
              {proj.image && (
                <img
                  src={`http://localhost:5000/uploads/${proj.image}`}
                  alt={proj.title}
                  className="cb-project-image"
                />
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="cb-section cb-certificates">
        <h2>Certificates</h2>
        <ul>
          {user?.certificates?.map((cert, i) =>
            readOnly ? (
              <li key={i}>{typeof cert === "string" ? cert : cert.name}</li>
            ) : (
              <li key={i}>
                <input
                  type="text"
                  value={typeof cert === "string" ? cert : cert.name}
                  onChange={(e) => handleArrayChange("certificates", i, e.target.value)}
                  placeholder="Certificate name"
                />
              </li>
            )
          )}
        </ul>
      </section>

      <footer className="cb-footer">
        <h2>Connect</h2>
        <div className="cb-social">
          {user?.socialLinks?.map((link, i) =>
            readOnly ? (
              <div key={i}>
                {link.platform} - {link.url}
              </div>
            ) : (
              <div key={i}>
                <input
                  type="text"
                  value={link.platform}
                  onChange={(e) =>
                    handleArrayChange("socialLinks", i, e.target.value, "platform")
                  }
                  placeholder="Platform"
                />
                {" - "}
                <input
                  type="text"
                  value={link.url}
                  onChange={(e) =>
                    handleArrayChange("socialLinks", i, e.target.value, "url")
                  }
                  placeholder="URL"
                />
              </div>
            )
          )}
        </div>
      </footer>

      {user?.resume && (
  <section className="cb-section cb-resume">
    <h2>Resume</h2>
    {readOnly ? (
      <div className="cb-resume-download">
        <a
          href={`http://localhost:5000/uploads/${user.resume}`}
          target="_blank"
          rel="noopener noreferrer"
          className="cb-resume-link"
        >
          Download Resume
        </a>
      </div>
    ) : (
      <p>Resume uploaded: {user.resume}</p>
    )}
  </section>
)}
    </div>
  );
}

export default CreativeBlue;