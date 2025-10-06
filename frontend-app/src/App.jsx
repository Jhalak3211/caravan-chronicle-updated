import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import Register from "./components/Register.jsx";
import Login from "./components/Login.jsx";
import ComplaintForm from "./components/ComplaintForm.jsx";

// Component to handle dynamic navigation links
const AuthButtons = () => {
  const navigate = useNavigate();
  // Check for the token to determine authentication state
  const token = localStorage.getItem("token"); 

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div style={{ display: 'flex', gap: '1rem' }}>
      {!token ? (
        <>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
        </>
      ) : (
        <>
          <Link to="/complaint">Submit Complaint</Link>
          <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </div>
  );
};


function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Complaint System</Link>
        <AuthButtons />
      </nav>

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/complaint" element={<ComplaintForm />} />
        <Route path="/" element={<div style={{ textAlign: 'center', marginTop: '5rem', fontSize: '1.25rem' }}>Welcome! Please Register or Login to continue.</div>} />
      </Routes>
    </Router>
  );
}

export default App;