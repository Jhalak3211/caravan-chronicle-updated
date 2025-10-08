import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import Register from "./components/Register.jsx";
import Login from "./components/Login.jsx";
import ComplaintForm from "./components/ComplaintForm.jsx";
import CitizenDashboard from "./components/citizenDashboard.jsx";
import "./App.css";

// Component for dynamic auth buttons
const AuthButtons = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="auth-buttons">
      {!token ? (
        <>
          <Link to="/register" className="nav-link">Register</Link>
          <Link to="/login" className="nav-link">Login</Link>
        </>
      ) : (
        <>
          <Link to="/complaint" className="nav-link">Submit Complaint</Link>
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </>
      )}
    </div>
  );
};

function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/" className="logo">Complaint System</Link>
        <AuthButtons />
      </nav>
      
      <div className="content-container">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/complaint" element={<ComplaintForm />} />
          <Route path="/dashboard" element={<CitizenDashboard />} />
          <Route path="/" element={
            <div className="welcome-text">
              Welcome! Please Register or Login to continue.
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


