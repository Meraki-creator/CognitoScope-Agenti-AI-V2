import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
function Processing() {

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {

    const timer = setTimeout(() => {

      navigate("/results", {
        state: {
          answers: location.state?.answers
        }
      });

    }, 3000);

    return () => clearTimeout(timer);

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