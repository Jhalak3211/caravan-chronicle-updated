// client/src/Components/MyGrievance.jsx

import React, { useState, useEffect } from 'react';
import createAuthenticatedApi from '../api/Api.js'; 
import { useAuth } from '../context/AuthContext.jsx'; 
import { useNavigate } from 'react-router-dom';

export default function MyGrievance() {
    const { isAuthenticated } = useAuth(); 
    const navigate = useNavigate();
    
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchMyComplaints = async () => {
        setLoading(true);
        try {
            const api = createAuthenticatedApi();
            // GET /api/complaints/my - Fetches complaints submitted by the current user's ID
            const response = await api.get('/complaints/my');
            
            // Sort by status (Resolved first, then In Progress, then Open)
            const sorted = response.data.sort((a, b) => {
                if (a.status === 'RESOLVED') return -1;
                if (b.status === 'RESOLVED') return 1;
                return new Date(b.created_at) - new Date(a.created_at);
            });

            setComplaints(sorted);
            
        } catch (err) {
            console.error("Error fetching complaints:", err);
            setError("Failed to load your complaints history. Please try logging in again.");
        } finally {
            setLoading(false);
        }
    };

    // Initial Data Fetch and Security Check
    useEffect(() => {
        if (!isAuthenticated) {
            navigate("/userlogin");
            return;
        }
        fetchMyComplaints();
    }, [isAuthenticated, navigate]);

    if (loading) return <div className="text-center p-8">Loading Complaints...</div>;
    if (error) return <div className="text-red-500 text-center p-8">{error}</div>;
    if (complaints.length === 0) return <div className="text-center p-8">You have not filed any grievances yet.</div>;

    return (
        <div className="p-8">
            <h2 className="text-3xl font-bold mb-6 text-center">My Submitted Grievances</h2>
            {complaints.map((c) => (
                <div key={c._id} className="border p-4 mb-4 rounded-lg shadow-sm bg-white">
                    <p className="font-semibold text-lg">{c.title}</p>
                    <p className="text-gray-600">Status: 
                        <span className={`font-bold ml-2 ${
                            c.status === 'RESOLVED' ? 'text-green-600' : c.status === 'IN_PROGRESS' ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                            {c.status}
                        </span>
                    </p>
                    <p className="text-sm text-gray-500">Filed on: {new Date(c.created_at).toLocaleDateString()}</p>
                </div>
            ))}
        </div>
    );
}