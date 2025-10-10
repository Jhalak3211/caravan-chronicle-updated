import React, { useEffect, useState } from "react";
import axios from "axios";

const COLORS = {
  violetDark: "#2e1834",
  violetMid: "#4B0082",
  gold: "#CC9901",
  white: "#ffffff",
};

export default function ComplaintLifecycle() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchComplaints = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      if (!token) {
         console.error("No token found in localStorage");
       }
     

      const res = await axios.get("http://localhost:5000/api/complaints", {
        headers: { "x-auth-token": token },
      });

      setComplaints(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching complaints:", err);
      setError(err.response?.data?.message || err.message || "Failed to fetch complaints");
      setComplaints([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  if (loading) return <p style={{ color: COLORS.gold }}>Loading complaints...</p>;
  if (error) return (
    <div style={{ color: COLORS.gold }}>
      <p>Error: {error}</p>
      <button onClick={fetchComplaints}>Retry</button>
    </div>
  );

  return (
    <div style={{ color: COLORS.gold }}>
      {complaints.length === 0 ? (
        <p>No complaints submitted yet.</p>
      ) : (
        <ul>
          {complaints.map((c) => (
            <li key={c._id} style={{ marginBottom: "1rem", border: `1px solid ${COLORS.gold}`, padding: "0.5rem", borderRadius: "8px" }}>
              <strong>{c.title}</strong> — Status: {c.status || "OPEN"}
              <p>{c.description}</p>
              {c.photo_url && <img src={c.photo_url} alt="Complaint" style={{ maxWidth: "100%", borderRadius: "6px" }} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

