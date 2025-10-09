import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import Register from "./components/pages/auth/Register.jsx";
import Login from "./components/pages/auth/Login.jsx";
import ComplaintForm from "./components/pages/Citizen/ComplaintForm.jsx";
import AdminDashboard from "./components/pages/Admin/AdminDashboard.jsx";
import StaffDashboard from "./components/pages/Staff/StaffDashboard.jsx";
import CitizenDashboard from "./components/pages/Citizen/CitizenDashboard.jsx";

// 🔹 Component to handle dynamic navigation links
export function AuthButtons() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div style={{ display: "flex", gap: "1rem", margin: "1rem" }}>
      {!token ? (
        <>
          <Link to="/register" className="nav-link">Register</Link>
          <Link to="/login" className="nav-link">Login</Link>
        </>
      ) : (
        <>
          {/* Citizen Link */}
          {user?.role === "citizen" && <Link to="/complaint">Submit Complaint</Link>}

          {/* Staff Link */}
          {(user?.role === "staff" || user?.role === "admin") && (
            <Link to="/staff/dashboard">Staff Dashboard</Link>
          )}

          {/* Admin Link */}
          {user?.role === "admin" && <Link to="/admin/dashboard">Admin Dashboard</Link>}

          <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </div>
  );
}

// 🔹 Main App Component
export default function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/" className="logo">Complaint System</Link>
        <AuthButtons />
      </nav>

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/complaint" element={<ComplaintForm />} />
        <Route path="/staff/dashboard" element={<StaffDashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/citizen/dashboard" element={<CitizenDashboard />} />

        {/* Fixed closing Route */}
        <Route
          path="/"
          element={
            <div style={{ textAlign: "center", marginTop: "5rem", fontSize: "1.25rem" }}>
              Welcome! Please Register or Login to continue.
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

