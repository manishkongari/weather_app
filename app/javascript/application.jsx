// app/javascript/application.jsx

// Import React core and DOM rendering tools
import React from "react";
import { createRoot } from "react-dom/client";

// Import the main React component of the app
import App from "./components/App";

// Wait until the HTML document has fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Find the HTML element where the React app will be mounted
  const container = document.getElementById("react-app");

  // Only initialize React if the container exists
  if (container) {
    const root = createRoot(container); // Create a React root
    root.render(<App />); // Render the main App component inside the container
  }
});