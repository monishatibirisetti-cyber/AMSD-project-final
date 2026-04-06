import React from "react";
import "./MinimalWhite.css";

function MinimalWhite({ user, setUser, readOnly = false }) {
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
    <div className="minimal-white">
      <header className="mw-header">
        <h1
          contentEditable={!readOnly}
          suppressContentEditableWarning
          onBlur={(e) => !readOnly && handleChange("name", e.target.innerText)}
        >
          {user?.name}
        </h1>
        <p
          className="mw-tagline"
          contentEditable={!readOnly}
          suppressContentEditableWarning
          onBlur={(e) => !readOnly && handleChange("tagline", e.target.innerText)}
        >
          {user?.tagline}
        </p>
      </header>

      <section className="mw-section">
        <h2>About Me</h2>
        <p
          contentEditable={!readOnly}
          suppressContentEditableWarning
          onBlur={(e) => !readOnly && handleChange("about", e.target.innerText)}
        >
          {user?.about}
        </p>
      </section>

      <section className="mw-section">
        <h2>Skills</h2>
        <ul>
          {user?.skills?.map((skill, i) =>
            readOnly ? (
              <li key={i}>{skill}</li>
            ) : (
              <li
                key={i}
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => handleArrayChange("skills", i, e.target.innerText)}
              >
                {skill}
              </li>
            )
          )}
        </ul>
      </section>

      <section className="mw-section">
        <h2>Projects</h2>
        {user?.projects?.map((proj, i) => (
          <div key={i} className="mw-project">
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

            {/* ✅ Project image inline */}
            {proj.image && (
              <img
                src={`http://localhost:5000/uploads/${proj.image}`}
                alt={proj.title}
                className="mw-project-image"
              />
            )}
          </div>
        ))}
      </section>

      <section className="mw-section">
        <h2>Certificates & Achievements</h2>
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

      <footer className="mw-footer">
        <h2>Connect with me</h2>
        <div className="mw-social">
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
  <section className="mw-section mw-resume">
    <h2>Resume</h2>
    {readOnly ? (
      <div className="mw-resume-download">
        <a
          href={`http://localhost:5000/uploads/${user.resume}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mw-resume-link"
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

export default MinimalWhite;