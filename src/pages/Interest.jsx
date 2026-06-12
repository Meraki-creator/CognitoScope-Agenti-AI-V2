import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Interest() {

  const navigate = useNavigate();

  const [interest, setInterest] = useState("");
  const [level, setLevel] = useState("");

  return (
    <div className="interest-page">

      <div className="interest-card">

        <h1>Select Your Interest</h1>

        <select
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
        >
          <option value="">Choose Interest</option>

          <option>Technology & AI</option>
          <option>Psychology</option>
          <option>Gaming</option>
          <option>Science</option>
          <option>Business</option>
          <option>Philosophy</option>
          <option>Self Improvement</option>
          <option>Movies & Storytelling</option>
        </select>

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="">Knowledge Level</option>

          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <button
          onClick={() => {
            if (interest && level) {
              navigate("/assessment", {
  state: {
    interest,
    level
  }
});
            }
          }}
        >
          Continue →
        </button>

      </div>

    </div>
  );
}

export default Interest;