// components/Loader.jsx
// A simple animated loading spinner shown while data is being fetched

import React from "react";
import "../styles/Loader.css";

function Loader() {
  return (
    <div className="loader-container">
      <div className="spinner" />
      <p className="loader-text">Fetching weather data...</p>
    </div>
  );
}

export default Loader;
