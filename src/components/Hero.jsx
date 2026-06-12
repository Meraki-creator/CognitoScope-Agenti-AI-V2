import { useNavigate } from "react-router-dom";

function Hero() {

  const navigate = useNavigate();

  return (
    <section className="hero">

      <div className="hero-badge">
        ✦ Cognitive Intelligence Engine
      </div>

      <h1>
        COGNITOSCOPE
      </h1>

      <p>
        Observe • Reason • Evolve
      </p>

      <button
        className="hero-btn"
        onClick={() => navigate("/interest")}
      >
        BEGIN ANALYSIS →
      </button>

    </section>
  );
}

export default Hero;