import React, { useState, useEffect } from "react";
import FactCard from "../components/FactCard";
import FactButton from "../components/FactButton";
import { Link } from "react-router-dom";

const FactViewer = () => {
  const [fact, setFact] = useState("");

  const fetchFact = async () => {
    try {
      const res = await fetch("https://catfact.ninja/fact");
      const data = await res.json();
      setFact(data.fact);
    } catch {
      setFact("Failed to fetch a cat fact.");
    }
  };

  useEffect(() => {
    fetchFact();
  }, []);

  return (
    <div className="center">
      <h1>Random Cat Fact</h1>
      <FactCard fact={fact} />
      <FactButton onClick={fetchFact} />
      <div style={{ marginTop: "20px" }}>
        <Link to="/LandingPage">About App</Link>
      </div>
    </div>
  );
};

export default FactViewer;
