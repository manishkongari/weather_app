// app/javascript/components/ErrorToast.jsx

import React from "react";
import "./ErrorToast.css"; // Styling for the toast notification

/**
 * ErrorToast Component
 * 
 * This component displays an error message as a small popup (toast).
 * It only appears when there is a message to show.
 *
 * Props:
 * - message: string → the error message to display
 * - onClose: function → function to call when user closes the toast
 */
export default function ErrorToast({ message, onClose }) {
  // If there is no error message, render nothing
  if (!message) return null;

  return (
    <div className="error-toast">
      {/* Error message text */}
      <span>{message}</span>

      {/* Close button */}
      <button className="close-btn" onClick={onClose}>
        × {/* The "×" is a cross mark symbol */}
      </button>
    </div>
  );
}