import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { generateReport } from "../services/groq";
function Processing() {

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {

  const runAnalysis = async () => {

    const report =
      await generateReport(
        location.state?.interest,
        location.state?.level,
        location.state?.answers || []
      );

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