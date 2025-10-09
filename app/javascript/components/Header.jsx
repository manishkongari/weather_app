// app/javascript/components/Header.jsx

import React from "react";
import "./Header.css"; // Styling for the header

/**
 * Header Component
 * 
 * This component displays the header section of the app.
 * It contains the app title and a simple navigation menu.
 */
function Header() {
  return (
    <header className="app-header">
      {/* App title with an icon */}
      <h1>🌤 Weather Forecast App</h1>

      {/* Navigation bar */}
      <nav>
        <a href="/">Home</a> {/* Link to homepage */}
      </nav>
    </header>
  );
}

export default Header;