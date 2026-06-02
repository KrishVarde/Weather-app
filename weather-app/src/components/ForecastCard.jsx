// components/ForecastCard.jsx
// Renders a single day in the 5-day forecast

import React from "react";
import { getWeatherDescription, formatDay } from "../services/weatherService";
import "../styles/ForecastCard.css";

function ForecastCard({ date, maxTemp, minTemp, weatherCode, isToday }) {
  // Get the emoji and label for this day's weather code
  const weather = getWeatherDescription(weatherCode);

  return (
    <div className={`forecast-card ${isToday ? "forecast-card--today" : ""}`}>
      {/* Day label (Today / Mon Jan 1) */}
      <p className="forecast-day">{formatDay(date, isToday)}</p>

      {/* Weather emoji */}
      <span className="forecast-emoji">{weather.emoji}</span>

      {/* Weather condition label */}
      <p className="forecast-condition">{weather.label}</p>

      {/* Temperature range */}
      <div className="forecast-temps">
        <span className="forecast-max">{Math.round(maxTemp)}°</span>
        <span className="forecast-separator">/</span>
        <span className="forecast-min">{Math.round(minTemp)}°</span>
      </div>
    </div>
  );
}

export default ForecastCard;
