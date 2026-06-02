# 🌤️ WeatherNow

A beginner-friendly React weather application using the free **Open-Meteo API** — no API key required!

## Features

- 🔍 Search any city in the world
- 🌡️ Current temperature, feels-like, humidity, and wind speed
- 📅 6-day weather forecast (today + 5 days)
- ⚡ Live data via Open-Meteo (free, no sign-up needed)
- 📱 Responsive design for desktop and mobile
- 🎨 Modern dark glassmorphism UI

---

## Project Structure

```
weather-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx       # City search input + button
│   │   ├── CurrentWeather.jsx  # Current weather card
│   │   ├── ForecastCard.jsx    # Single forecast day card
│   │   ├── Loader.jsx          # Loading spinner
│   │   └── ErrorMessage.jsx    # Error display
│   ├── services/
│   │   └── weatherService.js   # All API calls (Open-Meteo)
│   ├── styles/
│   │   ├── App.css
│   │   ├── SearchBar.css
│   │   ├── CurrentWeather.css
│   │   ├── ForecastCard.css
│   │   ├── Loader.css
│   │   └── ErrorMessage.css
│   ├── App.jsx                 # Root component
│   └── index.js                # React entry point
├── package.json
└── README.md
```

---

## APIs Used

| API | Purpose |
|-----|---------|
| [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) | Convert city name → latitude/longitude |
| [Open-Meteo Forecast](https://open-meteo.com/en/docs) | Fetch current weather + daily forecast |

✅ Both APIs are **free** and require **no API key**.

---

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher) — [Download here](https://nodejs.org)
- npm (comes with Node.js)

### Steps

**1. Navigate to the project folder:**
```bash
cd weather-app
```

**2. Install dependencies:**
```bash
npm install
```

**3. Start the development server:**
```bash
npm start
```

**4. Open your browser:**
```
http://localhost:3000
```

---

## Build for Production

```bash
npm run build
```

This creates an optimized build in the `/build` folder.

---

## How It Works

1. User types a city name and clicks Search
2. `getCityCoordinates()` calls the Geocoding API to get lat/lon
3. `getWeatherData()` calls the Forecast API with those coordinates
4. React state updates and the weather cards render
5. WMO weather codes are mapped to human-readable labels and emojis

---

## Tech Stack

- **React 18** — UI framework
- **Axios** — HTTP requests
- **Open-Meteo** — Free weather API
- **Plain CSS** — Styling (no frameworks)
- **Google Fonts** — Sora + DM Mono typefaces

---

## Beginner Tips

- All API logic lives in `src/services/weatherService.js` — one place to look!
- State management uses only `useState` and no external libraries
- Each component has its own CSS file for easy editing
- Comments are included throughout the code to explain each step
