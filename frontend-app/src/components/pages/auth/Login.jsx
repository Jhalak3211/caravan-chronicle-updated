// src/components/pages/auth/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../../../assets/beautiful-shot-starry-night-sky.jpg";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Add login logic here
    console.log({ email, password });
    navigate("/dashboard"); // redirect after login
  };

  return (
    <div
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Dark Violet Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(55, 0, 88, 0.7)", // dark violet overlay
          zIndex: 1,
        }}
      ></div>

      {/* Login Form */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          backgroundColor: "rgba(30, 0, 50, 0.85)", // deep violet card
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 0 30px rgba(0,0,0,0.7)",
          width: "350px",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: "12px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
          }}
        />
        <button
          onClick={handleSubmit}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#8A2BE2", // bright violet button
            color: "#dfdadac8",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#6a1fb3")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#8A2BE2")}
        >
          Login
        </button>
        <p style={{ textAlign: "center", marginTop: "15px", fontSize: "14px", color: "#dfdadac8" }}>
          Don't have an account? <span style={{ color: "#8A2BE2", cursor: "pointer" }}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}


