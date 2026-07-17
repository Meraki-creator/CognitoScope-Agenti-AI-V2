import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;
import axios from "axios";

function Assessment() {

  const navigate = useNavigate();
  const location = useLocation();

  const interest =
    location.state?.interest || "Technology & AI";

  const level =
    location.state?.level || "Beginner";

  const [step, setStep] = useState(1);
  const [questions, setQuestions] = useState([]);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

  const loadQuestions = async () => {

    setLoading(true);

const response = await axios.post(
  `${API_URL}/api/generate-questions`,
  {
    interest,
    level,
  }
);

setQuestions(response.data.questions);

    setLoading(false);
  };

  loadQuestions();

}, []);

  const nextStep = () => {

  if (!answer.trim()) return;

  const updatedAnswers = [
    ...answers,
    answer
  ];

  setAnswers(updatedAnswers);

  if (step < 3) {

    setStep(step + 1);

    setAnswer("");

  } else {

    navigate("/processing", {
      state: {
        interest,
        level,
        answers: updatedAnswers
      }
    });

  }
};

  return (
    <div className="assessment-page">

      <div className="assessment-card">

        <span className="question-count">
          Step {step} of 3
        </span>

        <h1>
  {loading
    ? "Generating Questions..."
    : questions[step - 1]}
</h1>

        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your response..."
          rows="6"
        />

        <button
          className="next-btn"
          onClick={nextStep}
          disabled={loading}
        >
          {loading
            ? "Thinking..."
            : step === 3
            ? "Analyze →"
            : "Continue →"}
        </button>

      </div>

    </div>
  );
}

export default Assessment;