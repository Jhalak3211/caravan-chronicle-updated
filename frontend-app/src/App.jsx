import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import Register from "./components/pages/auth/Register.jsx";
import Login from "./components/pages/auth/Login.jsx";
import ComplaintForm from "./components/pages/Citizen/ComplaintForm.jsx";
import AdminDashboard from "./components/pages/Admin/AdminDashboard.jsx";
import StaffDashboard from "./components/pages/Staff/StaffDashboard.jsx";
import CitizenDashboard from "./components/pages/Citizen/CitizenDashboard.jsx";

import ProtectedRoute from "./components/protectedRoute.jsx";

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
          {user?.role === "citizen" && <Link to="/dashboard/citizen">Dashboard</Link>}

          {/* Staff Link */}
          {user?.role === "staff" && <Link to="/dashboard/staff">Dashboard</Link>}

          {/* Admin Link */}
          {user?.role === "admin" && <Link to="/dashboard/admin">Dashboard</Link>}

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
      <nav className="navbar" style={{ display: "flex", justifyContent: "space-between", padding: "1rem", backgroundColor: "#f5f5f5" }}>
        <Link to="/" className="logo" style={{ fontWeight: "bold", fontSize: "1.5rem" }}>Complaint System</Link>
        <AuthButtons />
      </nav>

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<div style={{ textAlign: "center", marginTop: "5rem", fontSize: "1.25rem" }}>Welcome! Please Register or Login to continue.</div>} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Citizen Dashboard */}
        <Route
          path="/dashboard/citizen"
          element={
            <ProtectedRoute allowedRoles={["citizen"]}>
              <CitizenDashboard />
            </ProtectedRoute>
          }
        />

        {/* Staff Dashboard */}
        <Route
          path="/dashboard/staff"
          element={
            <ProtectedRoute allowedRoles={["staff", "officer"]}>
              <StaffDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard */}
        <Route
          path="/dashboard/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Fallback for unknown routes */}
        <Route
          path="*"
          element={<div style={{ textAlign: "center", marginTop: "5rem", fontSize: "1.25rem" }}>Page not found! Please login.</div>}
        />
      </Routes>
    </Router>
  );
}


