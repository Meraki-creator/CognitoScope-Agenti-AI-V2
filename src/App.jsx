import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Processing from "./pages/Processing";
import Landing from "./pages/Landing";
import Assessment from "./pages/Assessment";
import Results from "./pages/Results";
import Interest from "./pages/Interest";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Landing />}
        />
        <Route
         path="/interest"
         element={<Interest />}
        />
        <Route
  path="/processing"
  element={<Processing />}
/>
        <Route
          path="/assessment"
          element={<Assessment />}
        />
        <Route path="/results" element={<Results />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;