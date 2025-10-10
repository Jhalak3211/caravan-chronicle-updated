import React, { useState, useEffect } from "react";
import axiosInstance from "../../../api/axiosInstance";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const verifyAdmin = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login first");
        navigate("/login");
        return;
      }

      try {
        const res = await axiosInstance.get("/api/dashboard/admin");
        setUsername(res.data.msg.replace("Welcome admin ", ""));
        setLoading(false);
      } catch (err) {
        console.error("❌ Authorization failed:", err);
        alert("You are not authorized to access this page!");
        localStorage.removeItem("token");
        navigate("/login");
      }
    };

    verifyAdmin();
  }, [navigate]);

  if (loading) return <p>Checking authorization...</p>;

  return (
    <div style={{ padding: "2rem", fontFamily: "Poppins, sans-serif" }}>
      <h2>Welcome, {username}! 👑</h2>
      <p>This is your admin dashboard.</p>
    </div>
  );
};

export default AdminDashboard;

