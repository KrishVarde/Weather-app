// components/ErrorMessage.jsx
// Displays an error message when city is not found or API fails

import React from "react";
import "../styles/ErrorMessage.css";

function ErrorMessage({ message }) {
  return (
    <div className="error-container">
      <span className="error-icon">⚠️</span>
      <p className="error-text">{message}</p>
      <p className="error-hint">Try searching for a different city name.</p>
    </div>
  );
}

export default ErrorMessage;
