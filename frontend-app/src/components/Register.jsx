// src/components/Register.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
         const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/register`, formData);

      
      if (res.data.token) {
        // --- CRITICAL AUTHENTICATION STEP ---
        localStorage.setItem("token", res.data.token); 
        alert("User registered and logged in successfully!");
        navigate("/complaint");
      } else {
        alert("Registration succeeded but no token received. Please log in.");
        navigate("/login");
      }
    } catch (error) {
      console.error("Registration failed:", error.response?.data || error.message);
      alert("Registration failed. Please check your credentials and ensure the backend is running.");
    }
  };

  return (
    <div className="form-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="username" placeholder="Username" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit" className="register-btn">Register</button>
      </form>
    </div>
  );
}