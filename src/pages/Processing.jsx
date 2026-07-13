import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;
function Processing() {

  const navigate = useNavigate();
  const location = useLocation();

 useEffect(() => {

  const runAnalysis = async () => {

    try {

      const response = await axios.post(
        `${API_URL}/api/analyze`,
        {
          interest: location.state?.interest,
          level: location.state?.level,
          answers: location.state?.answers || [],
        }
      );

      const report = response.data.report;

      navigate("/results", {
        state: {
          report,
        },
      });

    } catch (error) {

      console.error(error);

      alert("Unable to generate report. Please try again.");

    }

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