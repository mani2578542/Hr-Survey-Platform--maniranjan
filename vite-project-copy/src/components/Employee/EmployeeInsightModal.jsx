import React from "react";
export default function EmployeeInsightModal({ insight, onClose, employee }) {
  // Ensure the employee object is passed and used for the title
  const employeeName = employee ? employee.name : "Employee";

  return (
    // Modal Overlay
    <div style={styles.modalOverlay}>
      {/* Modal Content Box */}
      <div style={styles.modalContent}>
        {/* Modal Header */}
        <div style={styles.modalHeader}>
          <h3 style={styles.modalTitle}>{employeeName} Insight</h3>
          <button onClick={onClose} style={styles.closeButton}>
            &times; {/* Times symbol for a close icon */}
          </button>
        </div>

        {/* Insight Content */}
        <div style={styles.modalBody}>
          <pre style={styles.insightText}>{insight || "No insight available."}</pre>
        </div>

        {/* Modal Footer (optional, but good for consistent button placement) */}
        <div style={styles.modalFooter}>
          <button onClick={onClose} style={styles.actionButton}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.6)", // Dark semi-transparent background
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000, // Ensure it's on top of other content
    fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  modalContent: {
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.25)", // Stronger shadow for depth
    width: "90%",
    maxWidth: "600px", // Max width for larger screens
    maxHeight: "85%", // Max height to prevent overflow on smaller screens
    display: "flex",
    flexDirection: "column",
    overflow: "hidden", // Hide overflow for content
    animation: "fadeIn 0.3s ease-out", // Simple fade-in animation
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 25px",
    borderBottom: "1px solid #e0e0e0",
    backgroundColor: "#f8f9fa", // Light background for header
  },
  modalTitle: {
    margin: 0,
    fontSize: "1.6em",
    color: "#333333",
    fontWeight: "600",
  },
  closeButton: {
    backgroundColor: "transparent",
    border: "none",
    fontSize: "2em",
    cursor: "pointer",
    color: "#6c757d",
    padding: "5px 10px",
    borderRadius: "5px",
    transition: "color 0.2s ease, background-color 0.2s ease",
  },
  closeButtonHover: {
    color: "#333",
    backgroundColor: "#e9ecef",
  },
  modalBody: {
    padding: "25px",
    overflowY: "auto", // Enable scrolling for long content
    flexGrow: 1, // Allow body to take available space
  },
  insightText: {
    whiteSpace: "pre-wrap", // Preserve whitespace and wrap text
    wordBreak: "break-word", // Break long words if necessary
    fontSize: "1em",
    lineHeight: "1.6",
    color: "#444444",
    backgroundColor: "#fefefe", // Slightly different background for text area
    padding: "15px",
    borderRadius: "8px",
    border: "1px solid #f0f0f0",
  },
  modalFooter: {
    padding: "15px 25px",
    borderTop: "1px solid #e0e0e0",
    display: "flex",
    justifyContent: "flex-end", // Align button to the right
    backgroundColor: "#f8f9fa",
  },
  actionButton: {
    backgroundColor: "#007bff", // Primary action color
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "10px 20px",
    fontSize: "1em",
    cursor: "pointer",
    transition: "background-color 0.3s ease, transform 0.1s ease",
    fontWeight: "500",
  },
  actionButtonHover: {
    backgroundColor: "#0056b3",
    transform: "translateY(-1px)",
  },
  // Basic keyframe for fade-in animation (can be added to a global CSS or styled-components)
  // For inline styles, this would typically be done with a CSS-in-JS library that supports keyframes,
  // or by injecting a <style> tag. For this example, it's illustrative.
  // "@keyframes fadeIn": {
  //   "from": { opacity: 0, transform: "translateY(-20px)" },
  //   "to": { opacity: 1, transform: "translateY(0)" }
  // }
};