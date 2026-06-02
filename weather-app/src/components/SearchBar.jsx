// components/SearchBar.jsx
// Renders a search input for the user to type a city name

import React, { useState } from "react";
import "../styles/SearchBar.css";

function SearchBar({ onSearch, isLoading }) {
  // Local state to track what the user types
  const [inputValue, setInputValue] = useState("");

  // Called when the form is submitted
  function handleSubmit(e) {
    e.preventDefault(); // Prevent default browser form refresh

    const trimmed = inputValue.trim();
    if (!trimmed) return; // Don't search if input is empty

    onSearch(trimmed); // Pass city name up to App
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search for a city..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={isLoading} // Disable input while loading
        />
      </div>
      <button
        type="submit"
        className="search-button"
        disabled={isLoading || !inputValue.trim()}
      >
        {isLoading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}

export default SearchBar;
