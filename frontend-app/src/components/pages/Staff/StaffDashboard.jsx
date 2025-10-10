import React, { useState, useEffect } from "react";
import axiosInstance from "../../../api/axiosInstance";
import { useNavigate } from "react-router-dom";

const StaffDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const verifyStaff = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login first");
        navigate("/login");
        return;
      }

      try {
        const res = await axiosInstance.get("/api/dashboard/staff");
        setUsername(res.data.msg.replace("Welcome staff ", ""));
        setLoading(false);
      } catch (err) {
        console.error("❌ Authorization failed:", err);
        alert("You are not authorized to access this page!");
        localStorage.removeItem("token");
        navigate("/login");
      }
    };

    verifyStaff();
  }, [navigate]);

  if (loading) return <p>Checking authorization...</p>;

  return (
    <div style={{ padding: "2rem", fontFamily: "Poppins, sans-serif" }}>
      <h2>Welcome, {username}! 👨‍💼</h2>
      <p>This is your staff dashboard.</p>
    </div>
  );
};

export default StaffDashboard;

