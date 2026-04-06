import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    } else {
      navigate("/register");
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <h1>Build Your Professional Portfolio</h1>
        <p>
          Create and manage your online portfolio with ease. Whether you're a developer,
          designer, or student, this platform helps you present your work beautifully.
        </p>
        <button className="cta" onClick={handleGetStarted}>Get Started</button>
      </section>

      <section className="diamond-gallery">
        <div className="diamond-container">
          <img src="/images/portfolio1.jpg" alt="Top Portfolio" className="diamond top" />
          <img src="/images/portfolio2.jpg" alt="Right Portfolio" className="diamond right" />
          <img src="/images/portfolio3.jpg" alt="Bottom Portfolio" className="diamond bottom" />
          <img src="/images/portfolio4.webp" alt="Left Portfolio" className="diamond left" />
        </div>
      </section>
    </div>
  );
}

export default Home;