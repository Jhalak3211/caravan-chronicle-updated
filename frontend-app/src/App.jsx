import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";

import Register from "./components/pages/auth/Register.jsx";
import Login from "./components/pages/auth/Login.jsx";
import HomePage from "./components/pages/HomePage.jsx";
import ComplaintForm from "./components/pages/Citizen/ComplaintForm.jsx";
import AdminDashboard from "./components/pages/Admin/AdminDashboard.jsx";
import StaffDashboard from "./components/pages/Staff/StaffDashboard.jsx";
import CitizenDashboard from "./components/pages/Citizen/CitizenDashboard.jsx";
import ProtectedRoute from "./components/protectedRoute.jsx";

// 🔹 Auth Buttons Component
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
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      {!token ? (
        <>
          <Link to="/register" style={linkStyle}>
            Register
          </Link>
          <Link to="/login" style={linkStyle}>
            Login
          </Link>
        </>
      ) : (
        <>
          {user?.role === "citizen" && (
            <Link to="/dashboard/citizen" style={linkStyle}>
              Dashboard
            </Link>
          )}
          {user?.role === "staff" && (
            <Link to="/dashboard/staff" style={linkStyle}>
              Dashboard
            </Link>
          )}
          {user?.role === "admin" && (
            <Link to="/dashboard/admin" style={linkStyle}>
              Dashboard
            </Link>
          )}
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "#e63946",
              color: "white",
              border: "none",
              borderRadius: "5px",
              padding: "6px 12px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </>
      )}
    </div>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "#007bff",
  fontWeight: "500",
  fontSize: "1rem",
};

// 🔹 Main App Component
export default function App() {
  return (
    <Router>
      {/* 🔸 Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1rem 2rem",
          backgroundColor: "#f8f9fa",
          borderBottom: "1px solid #ddd",
        }}
      >
        <Link
          to="/"
          style={{
            fontWeight: "bold",
            fontSize: "1.5rem",
            textDecoration: "none",
            color: "#333",
          }}
        >
          Complaint System
        </Link>

        <AuthButtons />
      </nav>

      {/* 🔸 Routes */}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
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

        {/* Complaint Form */}
        <Route
          path="/complaint/new"
          element={
            <ProtectedRoute allowedRoles={["citizen"]}>
              <ComplaintForm />
            </ProtectedRoute>
          }
        />

        {/* Fallback Route */}
        <Route
          path="*"
          element={
            <div
              style={{
                textAlign: "center",
                marginTop: "5rem",
                fontSize: "1.25rem",
                color: "#555",
              }}
            >
              Page not found! Please login.
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

