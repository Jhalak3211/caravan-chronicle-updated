// client/src/Components/AdminPage.jsx (Conceptual Code)

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx'; 
import createAuthenticatedApi from '../api/Api.js'; 
// import Loading from './Loading.jsx'; // Assuming you have a Loading component

export default function AdminPage() {
    const { user, isAuthenticated, isLoading } = useAuth();
    const navigate = useNavigate();
    
    const [complaints, setComplaints] = useState([]);
    const [dataLoading, setDataLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- RBAC CHECK AND REDIRECTION ---
    useEffect(() => {
        if (!isLoading) {
            // 1. Check if user is logged in
            if (!isAuthenticated) {
                navigate("/userlogin", { replace: true });
                return;
            }
            // 2. Check Role: Only Staff or Admin are allowed on this dashboard
            if (user.role !== 'staff' && user.role !== 'admin') {
                alert("Access Denied. Redirecting to user page.");
                navigate("/userpage", { replace: true }); // Redirect to the citizen's view
            }
        }
    }, [isLoading, isAuthenticated, user, navigate]);

    // --- DATA FETCHING ---
    const fetchDashboardComplaints = async () => {
        if (user && (user.role === 'staff' || user.role === 'admin')) {
            setDataLoading(true);
            try {
                const api = createAuthenticatedApi();
                // 3. API Call: GET /api/complaints/dashboard (Fetches all OPEN/IN_PROGRESS complaints)
                const response = await api.get('/complaints/dashboard'); 
                setComplaints(response.data);
            } catch (err) {
                console.error("Error fetching dashboard data:", err);
                setError("Failed to load management dashboard data.");
            } finally {
                setDataLoading(false);
            }
        }
    };

    useEffect(() => {
        if (isAuthenticated && !dataLoading && !complaints.length) {
            fetchDashboardComplaints();
        }
    }, [isAuthenticated]); // Fetch data once authenticated

    // --- STATUS UPDATE ACTION ---
    const handleStatusUpdate = async (complaintId, newStatus) => {
        if (newStatus !== 'IN_PROGRESS' && newStatus !== 'RESOLVED') return;
        
        try {
            const api = createAuthenticatedApi();
            // 4. API Call: PUT /api/complaints/:id/status
            const response = await api.put(`/complaints/${complaintId}/status`, {
                status: newStatus 
            });
            
            // Success: Update the local state to show the change without full refresh
            setComplaints(prev => prev.map(c => 
                c._id === complaintId ? response.data : c
            ));
            alert(`Complaint ${complaintId} status updated to ${newStatus}.`);

        } catch (error) {
            console.error("Failed to update status:", error);
            alert("Failed to update status. Check backend connection.");
        }
    };

    if (isLoading || dataLoading) return <div>Loading...</div>; // Use <Loading /> here
    if (error) return <div className="text-red-500">{error}</div>;

    // --- JSX RENDERING ---
    return (
        <div className="p-8">
            <h1 className="text-4xl font-bold mb-6">Staff Management Dashboard</h1>
            <p className="mb-4">Showing {complaints.length} Unresolved Complaints.</p>

            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border">
                    <thead>
                        <tr>
                            <th className="py-2 px-4 border">ID</th>
                            <th className="py-2 px-4 border">Title</th>
                            <th className="py-2 px-4 border">Status</th>
                            <th className="py-2 px-4 border">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {complaints.map(c => (
                            <tr key={c._id}>
                                <td className="py-2 px-4 border text-sm">{c._id.substring(0, 8)}...</td>
                                <td className="py-2 px-4 border">{c.title}</td>
                                <td className="py-2 px-4 border">
                                    <span className={`px-2 py-1 rounded text-white ${c.status === 'OPEN' ? 'bg-red-500' : 'bg-yellow-500'}`}>
                                        {c.status}
                                    </span>
                                </td>
                                <td className="py-2 px-4 border">
                                    {/* Dropdown or buttons for status update */}
                                    <select
                                        defaultValue={c.status}
                                        onChange={(e) => handleStatusUpdate(c._id, e.target.value)}
                                        className="p-1 border rounded"
                                    >
                                        <option value="IN_PROGRESS">Set In Progress</option>
                                        <option value="RESOLVED">Mark Resolved</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}