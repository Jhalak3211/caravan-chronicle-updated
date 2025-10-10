import React, { useState } from "react";
import ComplaintForm from "./ComplaintForm"; // your existing complaint form component
import ComplaintLifecycle from "./ComplaintLifecycle";


const COLORS = {
  violetDark: "#2e1834",
  violetMid: "#4B0082",
  gold: "#CC9901",
  paleGold: "#e6c676",
  white: "#ffffff",
};

export default function CitizenDashboard() {
  const [activeMenu, setActiveMenu] = useState("dashboard");

  const sidebarStyle = {
    width: "220px",
    minHeight: "100vh",
    backgroundColor: COLORS.violetDark,
    color: COLORS.white,
    display: "flex",
    flexDirection: "column",
    padding: "1rem",
  };

  const sidebarItemStyle = (active) => ({
    padding: "0.8rem 1rem",
    marginBottom: "0.5rem",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: active ? COLORS.violetMid : "transparent",
    fontWeight: active ? "600" : "400",
    color: COLORS.white,
    transition: "0.2s",
  });

  const mainStyle = {
    flex: 1,
    padding: "2rem",
    background: "#f5f5f5",
    minHeight: "100vh",
    color: COLORS.violetDark,
  };

  const cardStyle = {
    background: COLORS.white,
    padding: "1.5rem",
    borderRadius: "12px",
    marginBottom: "1rem",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  };

  return (
    <div style={{ display: "flex", fontFamily: "Poppins, sans-serif" }}>
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "2rem" }}>Citizen Dashboard</h2>
        <div
          style={sidebarItemStyle(activeMenu === "dashboard")}
          onClick={() => setActiveMenu("dashboard")}
        >
          Dashboard
        </div>
        <div
          style={sidebarItemStyle(activeMenu === "complaint-form")}
          onClick={() => setActiveMenu("complaint-form")}
        >
          Submit Complaint
        </div>
        <div
          style={sidebarItemStyle(activeMenu === "lifecycle")}
          onClick={() => setActiveMenu("lifecycle")}
        >
          Complaint Lifecycle
        </div>
      </div>

      {/* Main Content */}
      <div style={mainStyle}>
        {activeMenu === "dashboard" && (
          <div style={cardStyle}>
            <h2>Welcome, Citizen! 🌟</h2>
            <p>Use the sidebar to submit a complaint or check its status.</p>
          </div>
        )}

        {activeMenu === "complaint-form" && <ComplaintForm />}

        {activeMenu === "lifecycle" && <ComplaintLifecycle />}
      </div>
    </div>
  );
}
