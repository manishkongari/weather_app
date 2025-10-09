// app/javascript/components/Weather.jsx

import React, { useState } from "react";

/**
 * Weather Component
 *
 * This component:
 * - Lets the user type a city name.
 * - Fetches weather data from the backend API.
 * - Displays the weather information or error messages.
 */
export default function Weather() {
  const [city, setCity] = useState(""); // Stores city input from user
  const [weatherData, setWeatherData] = useState(null); // Stores weather data returned by API
  const [loading, setLoading] = useState(false); // Tracks if fetch is in progress
  const [error, setError] = useState(null); // Stores error messages

  /**
   * fetchWeather
   * - Called when user clicks "Get Weather" button
   * - Fetches weather data from `/weather` endpoint
   */
  const fetchWeather = async () => {
    if (!city) return; // Do nothing if city is empty

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/weather?city=${city}`); // Call backend API
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to fetch"); // Handle errors

      setWeatherData(data); // Store fetched data
    } catch (err) {
      setError(err.message); // Store error message
    } finally {
      setLoading(false); // Stop spinner/loading indicator
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Weather Forecast</h1>

      {/* Input box for city name */}
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "5px", width: "200px" }}
      />

      {/* Fetch weather button */}
      <button onClick={fetchWeather} style={{ marginLeft: "10px" }}>
        Get Weather
      </button>

      {/* Loading indicator */}
      {loading && <p>Loading...</p>}

      {/* Error message */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Weather data display */}
      {weatherData && (
        <div style={{ marginTop: "20px" }}>
          <h2>{weatherData.location.name}, {weatherData.location.country}</h2>
          <p><strong>Temperature:</strong> {weatherData.current.temp_c}°C</p>
          <p><strong>Condition:</strong> {weatherData.current.condition.text}</p>
          <img src={`https:${weatherData.current.condition.icon}`} alt="icon" />
        </div>
      )}
    </div>
  );
}