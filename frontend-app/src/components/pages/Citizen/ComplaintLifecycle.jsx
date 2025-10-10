import React, { useEffect, useState } from "react";
import axios from "axios";

const COLORS = {
  violetDark: "#2e1834",
  white: "#ffffff",
};

export default function ComplaintLifecycle() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await axios.get("http://localhost:5000/api/complaints", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setComplaints(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch complaints.");
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  if (loading) return <p>Loading complaints...</p>;

  return (
    <div style={{ fontFamily: "Poppins, sans-serif" }}>
      <h2 style={{ marginBottom: "1rem", color: COLORS.violetDark }}>
        Complaint Lifecycle
      </h2>

      {complaints.length === 0 ? (
        <p>You have no complaints yet.</p>
      ) : (
        complaints.map((c) => (
          <div
            key={c._id}
            style={{
              backgroundColor: COLORS.white,
              padding: "1rem",
              borderRadius: "10px",
              marginBottom: "0.8rem",
              boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{c.title}</h3>
            <p>Status: {c.status}</p>
            <p>
              Submitted by: {c.submitted_by?.name || "N/A"} (
              {c.submitted_by?.email || "N/A"})
            </p>s
            {c.assigned_to && (
              <p>
                Assigned to: {c.assigned_to?.name || "N/A"} (
                {c.assigned_to?.email || "N/A"})
              </p>
            )}
            <p>
              Submitted on: {new Date(c.created_at).toLocaleDateString()}
            </p>
            {c.remarks && <p>Remarks: {c.remarks}</p>}
          </div>
        ))
      )}
    </div>
  );
}
