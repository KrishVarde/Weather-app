// services/weatherService.js
// All API calls to Open-Meteo are centralized here

import axios from "axios";

// Base URLs for the two Open-Meteo APIs we use
const GEO_API_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";

/**
 * Convert a city name to latitude and longitude.
 * Returns the first (best) match from the geocoding API.
 */
export async function getCityCoordinates(cityName) {
  const response = await axios.get(GEO_API_URL, {
    params: {
      name: cityName,
      count: 1,        // Only need the top result
      language: "en",
      format: "json",
    },
  });

  // If no results found, throw an error
  if (!response.data.results || response.data.results.length === 0) {
    throw new Error(`City "${cityName}" not found. Please try another name.`);
  }

  // Return the first result (name, lat, lon, country)
  const { name, latitude, longitude, country, admin1 } = response.data.results[0];
  return { name, latitude, longitude, country, region: admin1 };
}

/**
 * Fetch current weather + 5-day forecast for given coordinates.
 * Uses Open-Meteo Forecast API.
 */
export async function getWeatherData(latitude, longitude) {
  const response = await axios.get(WEATHER_API_URL, {
    params: {
      latitude,
      longitude,
      // Current weather fields
      current: [
        "temperature_2m",
        "relative_humidity_2m",
        "wind_speed_10m",
        "weather_code",
        "apparent_temperature",
      ].join(","),
      // Daily forecast fields (6 days = today + 5 forecast days)
      daily: [
        "temperature_2m_max",
        "temperature_2m_min",
        "weather_code",
      ].join(","),
      forecast_days: 6,
      timezone: "auto",  // Auto-detect timezone from coordinates
    },
  });

  return response.data;
}

/**
 * Map WMO weather code to a human-readable condition and emoji.
 * Reference: https://open-meteo.com/en/docs (WMO Weather interpretation codes)
 */
export function getWeatherDescription(code) {
  const weatherCodes = {
    0:  { label: "Clear Sky",          emoji: "☀️" },
    1:  { label: "Mainly Clear",       emoji: "🌤️" },
    2:  { label: "Partly Cloudy",      emoji: "⛅" },
    3:  { label: "Overcast",           emoji: "☁️" },
    45: { label: "Foggy",              emoji: "🌫️" },
    48: { label: "Icy Fog",            emoji: "🌫️" },
    51: { label: "Light Drizzle",      emoji: "🌦️" },
    53: { label: "Drizzle",            emoji: "🌦️" },
    55: { label: "Heavy Drizzle",      emoji: "🌧️" },
    61: { label: "Light Rain",         emoji: "🌧️" },
    63: { label: "Rain",               emoji: "🌧️" },
    65: { label: "Heavy Rain",         emoji: "🌧️" },
    71: { label: "Light Snow",         emoji: "🌨️" },
    73: { label: "Snow",               emoji: "❄️" },
    75: { label: "Heavy Snow",         emoji: "❄️" },
    77: { label: "Snow Grains",        emoji: "🌨️" },
    80: { label: "Light Showers",      emoji: "🌦️" },
    81: { label: "Showers",            emoji: "🌧️" },
    82: { label: "Heavy Showers",      emoji: "⛈️" },
    85: { label: "Snow Showers",       emoji: "🌨️" },
    86: { label: "Heavy Snow Showers", emoji: "❄️" },
    95: { label: "Thunderstorm",       emoji: "⛈️" },
    96: { label: "Thunderstorm + Hail",emoji: "⛈️" },
    99: { label: "Severe Thunderstorm",emoji: "🌩️" },
  };

  return weatherCodes[code] || { label: "Unknown", emoji: "🌡️" };
}

/**
 * Format an ISO date string (YYYY-MM-DD) into a friendly weekday name.
 */
export function formatDay(dateString, isToday = false) {
  if (isToday) return "Today";
  const date = new Date(dateString + "T12:00:00"); // noon to avoid timezone edge cases
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}
