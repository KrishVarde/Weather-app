// components/CurrentWeather.jsx
// Displays current weather details for the searched city

import React from "react";
import { getWeatherDescription } from "../services/weatherService";
import "../styles/CurrentWeather.css";

function CurrentWeather({ city, currentData, timezone }) {
  // Destructure the values we need from the API response
  const {
    temperature_2m,
    relative_humidity_2m,
    wind_speed_10m,
    weather_code,
    apparent_temperature,
  } = currentData;

  // Get the human-readable label and emoji for the weather code
  const weather = getWeatherDescription(weather_code);

  // Format today's date and current time nicely
  const now = new Date();
  const dateString = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const timeString = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="current-weather-card">
      {/* City name and location */}
      <div className="city-info">
        <h2 className="city-name">
          📍 {city.name}
          {city.region ? `, ${city.region}` : ""}
        </h2>
        <p className="city-country">{city.country}</p>
        <p className="date-time">
          {dateString} &bull; {timeString}
        </p>
      </div>

      {/* Main temperature display */}
      <div className="temp-section">
        <span className="weather-emoji">{weather.emoji}</span>
        <div className="temp-info">
          <span className="temperature">{Math.round(temperature_2m)}°C</span>
          <span className="feels-like">
            Feels like {Math.round(apparent_temperature)}°C
          </span>
        </div>
      </div>

      {/* Weather condition label */}
      <p className="weather-condition">{weather.label}</p>

      {/* Extra stats: humidity and wind */}
      <div className="weather-stats">
        <div className="stat-item">
          <span className="stat-icon">💧</span>
          <div>
            <p className="stat-label">Humidity</p>
            <p className="stat-value">{relative_humidity_2m}%</p>
          </div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-icon">💨</span>
          <div>
            <p className="stat-label">Wind Speed</p>
            <p className="stat-value">{wind_speed_10m} km/h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;
