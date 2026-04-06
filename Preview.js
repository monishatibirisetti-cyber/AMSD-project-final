import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import ModernBrown from "../templates/ModernBrown";
import CreativeBlue from "../templates/CreativeBlue";
import MinimalWhite from "../templates/MinimalWhite";

function Preview() {
  const { templateName } = useParams();
  const navigate = useNavigate();

  // Demo data with resume + project images
  const demoUserData = {
    name: "Richard Sanchez",
    tagline: "Social Media Manager",
    about: "Delivering Digital Growth through Strategic Social Media Marketing",
    skills: ["Content Strategy", "Analytics", "Community Management"],
    projects: [
      {
        title: "Campaign A",
        description: "Boosted engagement by 40%",
        link: "#",
        image: "sample-project-a.png"
      },
      {
        title: "Campaign B",
        description: "Grew followers by 25%",
        link: "#",
        image: "sample-project-b.png"
      }
    ],
    certificates: ["Google Analytics Certified", "HubSpot Social Media"],
    socialLinks: [
      { platform: "Twitter", url: "https://twitter.com/reallygreatsite" },
      { platform: "LinkedIn", url: "https://linkedin.com/in/reallygreatsite" }
    ],
    resume: "sample-resume.pdf"
  };

  const templates = { ModernBrown, CreativeBlue, MinimalWhite };
  const TemplateComponent = templates[templateName];

  if (!TemplateComponent) return <h2>Template not found</h2>;

  return (
    <div className="preview-page">
      <h2>Preview – {templateName}</h2>

      {/* Render demo content in read-only mode */}
      <TemplateComponent user={demoUserData} setUser={() => {}} readOnly={true} />

      <button
        className="edit-btn"
        style={{ marginTop: "20px" }}
        onClick={() => navigate(`/editor/${templateName}`)}
      >
        Edit This Template
      </button>
    </div>
  );
}

export default Preview;