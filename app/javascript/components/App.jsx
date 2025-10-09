// app/javascript/components/App.jsx

import React, { useState, useEffect } from "react";
import "./App.css";
import Spinner from "./Spinner";       // Loading indicator
import ErrorToast from "./ErrorToast"; // Error popup message
import Header from "./Header";         // App header component

function App() {
  // State variables
  const [city, setCity] = useState("");            // Stores user input for city
  const [weather, setWeather] = useState(null);    // Stores fetched weather data
  const [loading, setLoading] = useState(false);   // Controls spinner display
  const [error, setError] = useState(null);        // Stores error message if any
  const [suggestions, setSuggestions] = useState([]); // Stores autocomplete suggestions

  /**
   * Fetch weather data from backend API for the given city.
   */
  const handleFetch = async () => {
    if (!city) return; // Skip if no city entered

    setLoading(true);   // Show spinner
    setError(null);     // Clear previous errors

    try {
      // Call backend API
      const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      if (!res.ok) throw new Error("Failed to fetch weather");

      const data = await res.json();
      setWeather(data); // Store fetched data
    } catch (err) {
      setError(err.message); // Store error message
    } finally {
      setLoading(false);     // Hide spinner
    }
  };

  /**
   * Fetch autocomplete suggestions when the city input changes.
   * Debounces requests to limit API calls.
   */
  useEffect(() => {
    if (city.length < 2) {
      setSuggestions([]); // Clear suggestions if input is too short
      return;
    }

    const fetchSuggestions = async () => {
      try {
        const res = await fetch(`/api/autocomplete?query=${encodeURIComponent(city)}`);
        if (!res.ok) throw new Error("Failed to fetch suggestions");

        const data = await res.json();
        setSuggestions(data.suggestions || []);
      } catch (err) {
        console.error(err);
      }
    };

    // Debounce input (300ms)
    const debounceTimeout = setTimeout(fetchSuggestions, 300);

    return () => clearTimeout(debounceTimeout);
  }, [city]); // Run when `city` changes

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      {/* App Header */}
      <Header />

      {/* Title */}
      <h1 style={{ color: "#2c3e50" }}>Weather Forecast App</h1>

      {/* Error Notification */}
      <ErrorToast message={error} onClose={() => setError(null)} />

      {/* City input and fetch button */}
      <div style={{ marginBottom: "20px", position: "relative" }}>
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ padding: "8px", width: "200px" }}
        />
        <button
          onClick={handleFetch}
          style={{
            padding: "8px 12px",
            marginLeft: "10px",
            backgroundColor: "#3498db",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Get Weather
        </button>

        {/* Autocomplete dropdown */}
        {suggestions.length > 0 && (
          <ul
            style={{
              listStyle: "none",
              padding: "5px",
              margin: 0,
              border: "1px solid #ccc",
              position: "absolute",
              backgroundColor: "white",
              zIndex: 1000,
              width: "200px",
            }}
          >
            {suggestions.map((sugg, index) => (
              <li
                key={index}
                onClick={() => {
                  setCity(sugg);    // Set selected suggestion
                  setSuggestions([]); // Clear suggestions
                }}
                style={{
                  padding: "5px",
                  cursor: "pointer",
                  borderBottom: "1px solid #eee",
                }}
              >
                {sugg}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Loading Spinner */}
      {loading && <Spinner />}

      {/* Error message */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Weather display */}
      {weather && (
        <div style={{ marginTop: "20px" }}>
          {/* Location */}
          <h2>
            {weather.location.name}, {weather.location.country}
          </h2>

          {/* Cache information */}
          <p>
            <strong>From Cache:</strong> {weather.from_cache ? "Yes" : "No"}
          </p>
          {weather.ttl && (
            <p>
              <strong>Cache TTL:</strong> {weather.ttl} seconds
            </p>
          )}

          {/* Current weather */}
          <p>
            <strong>Temperature:</strong> {weather.current.temp_c}°C
          </p>
          <p>
            <strong>Condition:</strong> {weather.current.condition.text}
          </p>
          <img
            src={weather.current.condition.icon}
            alt="Weather icon"
            style={{ marginBottom: "20px" }}
          />

          {/* Forecast */}
          <h3>Forecast</h3>
          <div
            className="forecast-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "15px",
              marginTop: "20px",
            }}
          >
            {weather.forecast.forecastday.map((day, index) => (
              <div
                className="forecast-card"
                key={index}
                style={{
                  border: "1px solid #ccc",
                  padding: "10px",
                  borderRadius: "8px",
                  backgroundColor: "#f8f9fa",
                }}
              >
                <p><strong>{day.date}</strong></p>
                <p>Max: {day.day.maxtemp_c}°C</p>
                <p>Min: {day.day.mintemp_c}°C</p>
                <p>{day.day.condition.text}</p>
                <img
                  src={day.day.condition.icon}
                  alt="Forecast icon"
                  style={{ display: "block", margin: "auto" }}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;