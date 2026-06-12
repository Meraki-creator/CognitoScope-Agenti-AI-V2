import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Assessment() {

  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);

  const questions = {
    1: "What fascinates you most about your chosen interest?",
    2: "Why does that interest you?",
    3: "When facing a challenge, how do you usually approach it?",
    4: "Can you share a real example?",
    5: "Describe a moment that changed your perspective.",
    6: "What did you learn from that experience?"
  };

  const nextStep = () => {

  if (!answer.trim()) return;

  const updatedAnswers = [
    ...answers,
    answer
  ];

  setAnswers(updatedAnswers);

  if (step < 6) {

    setStep(step + 1);
    setAnswer("");

  } else {

    navigate("/processing", {
      state: {
        answers: updatedAnswers
      }
    });

  }
};

  return (
    <div className="assessment-page">

      <div className="assessment-card">

        <span className="question-count">
          Step {step} of 6
        </span>

        <h1>
          {questions[step]}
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
        >
          {step === 6
            ? "Analyze →"
            : "Continue →"}
        </button>

      </div>

    </div>
  );
}

export default Assessment;