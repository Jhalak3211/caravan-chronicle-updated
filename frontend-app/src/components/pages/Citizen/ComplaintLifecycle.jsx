import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ComplaintLifecycle() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:3000/api/complaints/my", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setComplaints(res.data);
      } catch (error) {
        console.error(error);
        alert("Failed to fetch complaints.");
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  if (loading) return <p>Loading complaints...</p>;

  return (
    <div>
      <h2 style={{ marginBottom: "1rem" }}>Complaint Lifecycle</h2>
      {complaints.length === 0 ? (
        <p>You have no complaints yet.</p>
      ) : (
        complaints.map((c) => (
          <div
            key={c._id}
            style={{
              backgroundColor: "#ffffff",
              padding: "1rem",
              borderRadius: "10px",
              marginBottom: "0.8rem",
              boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{c.title}</h3>
            <p>Status: {c.status}</p>
            <p>Submitted on: {new Date(c.created_at).toLocaleDateString()}</p>
          </div>
        ))
      )}
    </div>
  );
}
