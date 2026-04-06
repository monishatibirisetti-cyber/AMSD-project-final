import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SavedPortfolios.css";

// import templates
import ModernBrown from "../templates/ModernBrown";
import CreativeBlue from "../templates/CreativeBlue";
import MinimalWhite from "../templates/MinimalWhite";

function SavedPortfolios() {
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPortfolios = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/portfolio", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setPortfolios(data.portfolios || []);
      } catch (err) {
        console.error("Error fetching portfolios:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolios();
  }, []);

  if (loading) return <p>Loading portfolios...</p>;

  const templates = { ModernBrown, CreativeBlue, MinimalWhite };

  return (
    <div className="saved-portfolios-page">
      <h2>My Saved Portfolios</h2>
      {portfolios.length === 0 ? (
        <p className="empty-message">
          🚀 Your creative journey starts here — build your first portfolio today!
        </p>
      ) : (
        <div className="portfolio-list">
          {portfolios.map((pf) => {
            const TemplateComponent = templates[pf.templateId];
            return (
              <div key={pf._id} className="portfolio-output">
                {TemplateComponent ? (
                  <TemplateComponent user={pf} setUser={() => {}} readOnly={true} />
                ) : (
                  <div className="portfolio-card">
                    <h3>{pf.name || pf.templateId}</h3>
                    <p>{pf.tagline || "No tagline provided"}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SavedPortfolios;