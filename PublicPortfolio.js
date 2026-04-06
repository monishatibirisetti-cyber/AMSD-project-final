import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ModernBrown from "../templates/ModernBrown";
import CreativeBlue from "../templates/CreativeBlue";
import MinimalWhite from "../templates/MinimalWhite";

const templates = { ModernBrown, CreativeBlue, MinimalWhite };

function PublicPortfolio() {
  const { slug } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        // ✅ Adjusted to match backend route
        const res = await fetch(`http://localhost:5000/api/portfolio/portfolio/${slug}`);
        // const res = await fetch(`http://localhost:3000/portfolio/${slug}`);
        if (!res.ok) {
          throw new Error(`Failed to fetch portfolio: ${res.status}`);
        }
        const data = await res.json();
        setPortfolio(data);
      } catch (err) {
        console.error("Error loading public portfolio:", err);
        setPortfolio(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  if (loading) return <p>Loading...</p>;
  if (!portfolio) return <h2>Portfolio not found</h2>;

  // ✅ Pick the correct template based on templateId
  const TemplateComponent = templates[portfolio.templateId];
  if (!TemplateComponent) return <h2>Template not found</h2>;

  // ✅ Render the portfolio with its template
  return (
    <div className="public-portfolio">
      <TemplateComponent user={portfolio} />
    </div>
  );
}

export default PublicPortfolio;