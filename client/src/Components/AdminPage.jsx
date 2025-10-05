// client/src/Components/AdminPage.jsx (Conceptual Code for Staff Dashboard)

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx'; 
import createAuthenticatedApi from '../api/Api.js'; 

export default function AdminPage() {
    const { user, isAuthenticated, isLoading } = useAuth();
    const navigate = useNavigate();
    
    const [complaints, setComplaints] = useState([]);
    const [dataLoading, setDataLoading] = useState(true);
    const [error, setError] = useState(null);

    // RBAC CHECK: Redirect unauthorized users
    useEffect(() => {
        if (!isLoading && isAuthenticated && user) {
            if (user.role !== 'staff' && user.role !== 'admin') {
                alert("Access Denied. Redirecting.");
                navigate("/userpage", { replace: true });
            }
        }
        if (!isLoading && !isAuthenticated) {
            navigate("/userlogin", { replace: true });
        }
    }, [isLoading, isAuthenticated, user, navigate]);

    // --- DATA FETCHING ---
    const fetchDashboardComplaints = async () => {
        if (user && (user.role === 'staff' || user.role === 'admin')) {
            setDataLoading(true);
            try {
                const api = createAuthenticatedApi();
                // GET /api/complaints/dashboard - Fetches all non-RESOLVED complaints
                const response = await api.get('/complaints/dashboard'); 
                setComplaints(response.data);
            } catch (err) {
                console.error("Error fetching dashboard data:", err);
                setError("Failed to load management dashboard data. Check API keys.");
            } finally {
                setDataLoading(false);
            }
        }
    };

    useEffect(() => {
        // Fetch only after user details are loaded and confirmed as staff/admin
        if (isAuthenticated && (user?.role === 'staff' || user?.role === 'admin')) {
            fetchDashboardComplaints();
        }
    }, [isAuthenticated, user]); 

    // --- STATUS UPDATE ACTION ---
    const handleStatusUpdate = async (complaintId, newStatus) => {
        if (newStatus !== 'IN_PROGRESS' && newStatus !== 'RESOLVED') return;
        
        try {
            const api = createAuthenticatedApi();
            // PUT /api/complaints/:id/status
            await api.put(`/complaints/${complaintId}/status`, { status: newStatus });
            
            // Refresh the dashboard data
            await fetchDashboardComplaints(); 
            alert(`Complaint ${complaintId} status updated to ${newStatus}.`);

        } catch (error) {
            console.error("Failed to update status:", error);
            alert("Failed to update status. Check privileges.");
        }
    };

    if (isLoading || dataLoading) return <div className="text-center p-8">Loading Dashboard...</div>;
    if (error) return <div className="text-red-500 text-center p-8">{error}</div>;
    // Check if the user loaded but was unauthorized (the useEffect handles redirect, but this catches immediate rendering)
    if (!user || (user.role !== 'staff' && user.role !== 'admin')) return null; 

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
                            <th className="py-2 px-4 border">Location</th>
                            <th className="py-2 px-4 border">Status</th>
                            <th className="py-2 px-4 border">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {complaints.map(c => (
                            <tr key={c._id}>
                                <td className="py-2 px-4 border text-sm">{c._id.substring(0, 8)}...</td>
                                <td className="py-2 px-4 border">{c.title}</td>
                                <td className="py-2 px-4 border">{c.location.latitude}, {c.location.longitude}</td>
                                <td className="py-2 px-4 border">
                                    <span className={`px-2 py-1 rounded text-white ${c.status === 'OPEN' ? 'bg-red-500' : 'bg-yellow-500'}`}>
                                        {c.status}
                                    </span>
                                </td>
                                <td className="py-2 px-4 border">
                                    <select
                                        defaultValue={c.status}
                                        onChange={(e) => handleStatusUpdate(c._id, e.target.value)}
                                        className="p-1 border rounded"
                                    >
                                        <option value="OPEN" disabled={c.status === 'IN_PROGRESS'}>Re-Open</option>
                                        <option value="IN_PROGRESS" disabled={c.status === 'IN_PROGRESS'}>Set In Progress</option>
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