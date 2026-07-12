import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import axios from "axios";
function Processing() {

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {

  const runAnalysis = async () => {

    const response = await axios.post(
  "http://localhost:5000/api/analyze",
  {
    interest: location.state?.interest,
    level: location.state?.level,
    answers: location.state?.answers || [],
  }
);

const report = response.data.report;

    navigate("/results", {
      state: {
        report
      }
    });
  };

  runAnalysis();

}, []);

  return (
    <div className="processing-page">

      <div className="processing-card">

        <div className="loader"></div>

        <h1>
          Analyzing Cognitive Patterns...
        </h1>

        <p>
          Generating Neural Profile
        </p>

      </div>

    </div>
  );
}

export default Processing;