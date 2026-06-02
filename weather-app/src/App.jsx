// App.jsx
// Root component — manages state and coordinates all child components

import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import ForecastCard from "./components/ForecastCard";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import { getCityCoordinates, getWeatherData } from "./services/weatherService";
import "./styles/App.css";

function App() {
  // State: city info (name, lat, lon, country)
  const [city, setCity] = useState(null);

  // State: full weather API response
  const [weatherData, setWeatherData] = useState(null);

  // State: loading indicator
  const [isLoading, setIsLoading] = useState(false);

  // State: error message string (null = no error)
  const [error, setError] = useState(null);

  /**
   * Main search handler — triggered when user submits the search form.
   * 1. Geocode the city name to lat/lon
   * 2. Fetch weather data using those coordinates
   */
  async function handleSearch(cityName) {
    setIsLoading(true);  // Show loading spinner
    setError(null);       // Clear any previous error
    setWeatherData(null); // Clear previous weather

    try {
      // Step 1: Get coordinates from city name
      const cityInfo = await getCityCoordinates(cityName);
      setCity(cityInfo);

      // Step 2: Get weather data from coordinates
      const data = await getWeatherData(cityInfo.latitude, cityInfo.longitude);
      setWeatherData(data);
    } catch (err) {
      // Show error message if anything fails
      setError(err.message || "Something went wrong. Please try again.");
      setCity(null);
    } finally {
      setIsLoading(false); // Always hide spinner when done
    }
  }

  return (
    <div className="app">
      {/* Background decoration */}
      <div className="bg-orb bg-orb--1" />
      <div className="bg-orb bg-orb--2" />

      <div className="container">
        {/* App header */}
        <header className="app-header">
          <h1 className="app-title">
            <span className="title-icon">🌤️</span>
            WeatherNow
          </h1>
          <p className="app-subtitle">Real-time weather for any city in the world</p>
        </header>

        {/* Search bar */}
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        {/* Loading state */}
        {isLoading && <Loader />}

        {/* Error state */}
        {error && !isLoading && <ErrorMessage message={error} />}

        {/* Weather results — only shown when data is available */}
        {weatherData && !isLoading && (
          <div className="weather-results">
            {/* Current weather card */}
            <CurrentWeather
              city={city}
              currentData={weatherData.current}
              timezone={weatherData.timezone}
            />

            {/* 5-day forecast section */}
            <section className="forecast-section">
              <h3 className="forecast-title">5-Day Forecast</h3>
              <div className="forecast-grid">
                {/* Skip index 0 (today) and show next 5 days */}
                {weatherData.daily.time.slice(0, 6).map((date, index) => (
                  <ForecastCard
                    key={date}
                    date={date}
                    maxTemp={weatherData.daily.temperature_2m_max[index]}
                    minTemp={weatherData.daily.temperature_2m_min[index]}
                    weatherCode={weatherData.daily.weather_code[index]}
                    isToday={index === 0}
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Placeholder shown before any search */}
        {!weatherData && !isLoading && !error && (
          <div className="placeholder">
            <span className="placeholder-icon">🌍</span>
            <p>Search for a city to see the weather</p>
          </div>
        )}

        <footer className="app-footer">
          <p>Powered by <a href="https://open-meteo.com" target="_blank" rel="noreferrer">Open-Meteo</a></p>
        </footer>
      </div>
    </div>
  );
}

export default App;
