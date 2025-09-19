import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import FactViewer from "./pages/FactViewer";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FactViewer />} />
        <Route path="/LandingPage" element={<LandingPage />} />
      </Routes>
    </Router>
  );
}
