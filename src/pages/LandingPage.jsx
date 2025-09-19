import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => (
  <div className="center">
    <h1>Welcome to Cat Facts App!</h1>
    <p>Click below to see random cat facts.</p>
    <Link className="button" to="/">Go to Facts</Link>
  </div>
);

export default LandingPage;
