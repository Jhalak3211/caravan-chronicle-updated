// src/components/ComplaintForm.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ComplaintForm() {
  const [data, setData] = useState({ title: "", description: "", latitude: "", longitude: "" });
  const [photo, setPhoto] = useState(null);
  const navigate = useNavigate();

  // --- PROTECTED ROUTE CHECK ---
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    }
  }, [navigate]);

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Authentication required.");
      navigate("/login");
      return;
    }

    const formData = new FormData();
    Object.entries(data).forEach(([key, val]) => formData.append(key, val));
    if (photo) formData.append("photo", photo); // Appends the file

    try {
      await axios.post("http://localhost:5000/api/complaints", formData, {
        headers: {
          Authorization: `Bearer ${token}`, // Sending the token
          "Content-Type": "multipart/form-data", // Necessary for file uploads
        },
      });
      alert("Complaint submitted successfully!");
      // Reset form
      setData({ title: "", description: "", latitude: "", longitude: "" });
      setPhoto(null);
    } catch (error) {
      console.error("Complaint submission failed:", error.response?.data || error.message);
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
        alert("Session expired. Please log in again.");
      } else {
        alert("Submission failed. Check console for details.");
      }
    }
  };

  return (
    <div className="form-container">
      <h2>Submit Complaint</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={data.title} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" value={data.description} onChange={handleChange} required />
        <input name="latitude" placeholder="Latitude" value={data.latitude} onChange={handleChange} required />
        <input name="longitude" placeholder="Longitude" value={data.longitude} onChange={handleChange} required />
        <label>Attach Photo (Optional)</label>
        <input type="file" onChange={(e) => setPhoto(e.target.files[0])} />
        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
}