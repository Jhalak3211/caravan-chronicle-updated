import React, { useState } from "react";
import axiosInstance from "../../../api/axiosInstance"; // Use centralized axios
import { useNavigate } from "react-router-dom";

const COLORS = {
  violetDark: "#2e1834",
  violetMid: "#4B0082",
  gold: "#CC9901",
  paleGold: "#e6c676",
  glass: "rgba(255, 255, 255, 0.1)",
};

export default function Login() {
  const [formData, setFormData] = useState({ identifier: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(""); // Inline error message
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(""); // Clear previous errors

    try {
      const res = await axiosInstance.post("/api/auth/login", formData);

      if (res.data.token) {
          localStorage.setItem("token", res.data.token); // 
          localStorage.setItem("user", JSON.stringify(res.data.user));

        // Redirect based on role
        if (res.data.user.role === "admin") navigate("/dashboard/admin");
        else if (res.data.user.role === "staff") navigate("/dashboard/staff");
        else navigate("/dashboard/citizen");
      } else {
        setError("Login failed. No token received.");
      }
    } catch (err) {
      console.error("Login failed:", err.response?.data || err.message);
      setError(
        err.response?.data?.msg ||
          "Login failed. Please check your credentials and ensure the backend is running."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Styles (unchanged)
  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: `linear-gradient(135deg, ${COLORS.violetDark}, ${COLORS.violetMid})`,
    fontFamily: "Poppins, sans-serif",
    color: COLORS.gold,
    padding: "1rem",
  };

  const cardStyle = {
    background: COLORS.glass,
    backdropFilter: "blur(12px)",
    border: `1px solid ${COLORS.gold}`,
    borderRadius: "1rem",
    padding: "2.5rem 2rem",
    width: "100%",
    maxWidth: "400px",
    boxShadow: `0 0 25px rgba(0, 0, 0, 0.5)`,
  };

  const inputStyleBase = {
    width: "100%",
    padding: "0.75rem 1rem",
    borderRadius: "8px",
    border: `1px solid ${COLORS.paleGold}`,
    backgroundColor: "rgba(255,255,255,0.15)",
    color: COLORS.gold,
    outline: "none",
    fontSize: "0.95rem",
    transition: "box-shadow 0.2s ease, background-color 0.2s ease",
  };

  const buttonStyle = {
    width: "100%",
    padding: "0.9rem",
    background: COLORS.gold,
    color: COLORS.violetDark,
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    fontSize: "1rem",
    cursor: "pointer",
    transition: "box-shadow 0.3s ease, transform 0.1s ease",
    boxShadow: `0 0 12px ${COLORS.gold}`,
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2
          style={{
            textAlign: "center",
            fontSize: "1.9rem",
            fontWeight: "700",
            color: COLORS.gold,
            marginBottom: "1.5rem",
            textShadow: `0 0 8px ${COLORS.gold}`,
          }}
        >
          🌟 Welcome Back
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Identifier field */}
          <div style={{ marginBottom: "1.2rem" }}>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontSize: "0.9rem",
                color: COLORS.gold,
              }}
            >
              Email or Username
            </label>
            <input
              type="text"
              name="identifier"
              placeholder="Enter your email or username"
              onChange={handleChange}
              required
              style={inputStyleBase}
            />
          </div>

          {/* Password field */}
          <div style={{ marginBottom: "1.5rem" }}>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontSize: "0.9rem",
                color: COLORS.gold,
              }}
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              onChange={handleChange}
              required
              minLength={6}
              style={inputStyleBase}
            />
          </div>

          {/* Inline error */}
          {error && (
            <p style={{ color: "red", fontSize: "0.85rem", marginBottom: "1rem" }}>
              {error}
            </p>
          )}

          <button type="submit" style={buttonStyle} disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            fontSize: "0.85rem",
            marginTop: "1.5rem",
            color: COLORS.gold,
          }}
        >
          Don’t have an account?{" "}
          <span
            style={{
              color: COLORS.gold,
              cursor: "pointer",
              textDecoration: "underline",
              fontWeight: "600",
            }}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
