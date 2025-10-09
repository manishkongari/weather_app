// app/javascript/components/Spinner.jsx

import React from "react";
import "./Spinner.css"; // Styling for spinner animation

/**
 * Spinner Component
 * 
 * This component shows a loading animation while data is being fetched.
 * It appears whenever the app is waiting for a response from the server.
 */
export default function Spinner() {
  return (
    <div className="spinner-container">
      {/* The spinner animation */}
      <div className="spinner"></div>
    </div>
  );
}