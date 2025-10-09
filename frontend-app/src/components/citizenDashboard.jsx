import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./citizenDashboard.css";

export default function CitizenDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Protected route check
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchComplaints = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/complaints", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setComplaints(response.data);
      } catch (error) {
        console.error("Error fetching complaints:", error.response?.data || error.message);
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
          alert("Session expired. Please log in again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, [navigate]);

  if (loading) return <div className="loading">Loading your complaints...</div>;

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Your Complaints</h2>

      {complaints.length === 0 ? (
        <p className="empty-msg">No complaints submitted yet.</p>
      ) : (
        <ul className="complaint-list">
          {complaints.map((c) => (
            <li key={c._id} className="complaint-item">
              <div className="complaint-header">
                <span className="complaint-title">{c.title}</span>
                <span className="complaint-date">
                  {new Date(c.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="complaint-desc">{c.description}</p>
              {c.photoUrl && (
                <img
                  src={`http://localhost:5000/${c.photoUrl}`}
                  alt="Complaint"
                  className="complaint-photo"
                />
              )}
              <p className="complaint-status">
                Status: <strong>{c.status || "Pending"}</strong>
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

