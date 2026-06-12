

import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
function Results() {
  const location = useLocation();

const answers =
  location.state?.answers || [];
  let archetype = "Analytical Explorer";
  const navigate = useNavigate();

if (answers.join(" ").length > 300) {
  archetype = "Deep Thinker";
}

if (answers.join(" ").includes("business")) {
  archetype = "Strategic Builder";
}

if (answers.join(" ").includes("technology")) {
  archetype = "Systems Thinker";
}
  return (
    <div className="results-page">

      <div className="results-card">

        <span className="result-tag">
          COGNITIVE ANALYSIS COMPLETE
        </span>

        <h1>{archetype}</h1>

        <p className="result-summary">
          Your responses indicate a strong preference for
          structured reasoning, curiosity-driven learning,
          and deep exploration of ideas before forming
          conclusions.
        </p>
        <div className="archetype-card">

  <h3>📝 Cognitive Snapshot</h3>

  <p>
    Responses Collected:
    {" "}
    {answers.length}
  </p>

</div>
        <div className="archetype-card">
          <h3>🧠 Primary Archetype</h3>
          <p>
            Thinks deeply. Questions assumptions.
            Values understanding over speed.
          </p>
        </div>

        <div className="section-title">
          Core Strengths
        </div>

        <ul className="strength-list">
          <li>✓ Pattern Recognition</li>
          <li>✓ Logical Reasoning</li>
          <li>✓ Knowledge Curiosity</li>
          <li>✓ Long-Term Thinking</li>
        </ul>

        <div className="section-title">
          Growth Areas
        </div>

        <ul className="growth-list">
          <li>• Over-analysis in uncertain situations</li>
          <li>• Tendency to delay decisions</li>
          <li>• Information overload before action</li>
        </ul>

        <div className="section-title">
          Cognitive Metrics
        </div>

        <div className="result-item">
          <span>Reasoning</span>
          <span>92%</span>
        </div>
        <div className="result-bar">
          <div className="result-fill" style={{width:"92%"}}></div>
        </div>

        <div className="result-item">
          <span>Insight</span>
          <span>85%</span>
        </div>
        <div className="result-bar">
          <div className="result-fill" style={{width:"85%"}}></div>
        </div>

        <div className="result-item">
          <span>Creativity</span>
          <span>78%</span>
        </div>
        <div className="result-bar">
          <div className="result-fill" style={{width:"78%"}}></div>
        </div>

        <div className="result-item">
          <span>Adaptability</span>
          <span>88%</span>
        </div>
        <div className="result-bar">
          <div className="result-fill" style={{width:"88%"}}></div>
        </div>

        <div className="confidence-card">
          Analysis Confidence
          <span>87%</span>
        </div>

        <blockquote className="result-quote">
          "The quality of your thinking determines
          the quality of your decisions."
        </blockquote>

        <div className="result-buttons">

          <button
  className="download-btn"
  onClick={() =>
    alert("PDF Report Coming Soon")
  }
>
  Download Report
</button>

<button
  className="retake-btn"
  onClick={() => navigate("/")}
>
  Retake Assessment
</button>
        </div>

      </div>

    </div>
    
  );
}

export default Results;