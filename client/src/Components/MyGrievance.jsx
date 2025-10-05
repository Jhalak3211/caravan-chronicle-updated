import React, { useState, useEffect, Fragment } from "react";
import moment from "moment";
import Modal from "./Modal";
import Loading from "./Loading";
import { useNavigate } from "react-router-dom";

// IMPORT SECURE UTILITIES
import { useAuth } from '../context/AuthContext.jsx'; 
import createAuthenticatedApi from '../api/Api.js'; 


export default function MyGrievance(props) {
  // Use context for navigation and security check
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth(); 
  
  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [actionHistory, setActionHistory] = useState();
  const [rating, setRating] = useState(-1);

  // Function to refetch data after any action (replaces window.location.reload)
  const fetchGrievances = async () => {
    // Basic authentication guard
    if (!isAuthenticated) {
        navigate("/userlogin");
        return;
    }
    
    try {
      const api = createAuthenticatedApi();
      // Fetch only the current user's complaints
      const response = await api.get('/complaints/my');
      
      // Assume the backend returns an array of complaint objects
      const sortedGrievances = response.data.sort((a, b) => 
        a.status > b.status ? 1 : b.status > a.status ? -1 : 0
      );
      
      setGrievances(sortedGrievances);
    } catch (error) {
      console.error("Error fetching grievances:", error);
      // Optional: Handle token expiration redirect here
    } finally {
      setLoading(false);
    }
  };

  // Initial Data Fetch
  useEffect(() => {
    // Only run if the user is authenticated (prevents errors)
    if (isAuthenticated) {
        fetchGrievances();
    }
  }, [isAuthenticated]); // Rerun if auth status changes

  // ... (handleAction, changeRating, togglePasswordVisibility logic remains the same) ...

  // REFACTOR: Reopen function using the standard status update endpoint
  const handleReopen = async (id) => {
    setLoading(true);
    try {
      const api = createAuthenticatedApi();
      // Use the standard status update endpoint: PUT /api/complaints/:id/status
      await api.put(`complaints/${id}/status`, { status: 'IN_PROGRESS' }); 

      alert("Reopened Successfully");
      await fetchGrievances(); // Refresh data using the clean function
    } catch (error) {
      console.error(error);
      alert("Error Occured during Reopen");
    } finally {
        setLoading(false);
    }
  };
  
  // NOTE: We do not have a dedicated 'reminder' endpoint in the basic feature list.
  // We recommend removing this complex logic for now or implementing it in the backend first.
  
  // REFACTOR: Rating function
  const handleRating = async (id) => {
    if (rating === -1) {
      alert("Rating not given");
      return;
    }
    setLoading(true);
    try {
      const api = createAuthenticatedApi();
      // NOTE: Assuming backend uses PUT or PATCH for rating
      // You may need to create a dedicated backend route for rating: PUT /api/complaints/rate/:id
      await api.patch(`complaints/rate/${id}`, { rating: rating }); 

      alert("Rating submitted");
      await fetchGrievances();
    } catch (error) {
      console.error(error);
      alert("Error Occured during Rating");
    } finally {
      setLoading(false);
    }
  };

  // REFACTOR: Delete function
  const handleDelete = async (id) => {
    setLoading(true);
    try {
      const api = createAuthenticatedApi();
      await api.delete(`complaints/${id}`);
      
      alert("Deleted Successfully");
      await fetchGrievances(); // Refresh data
    } catch (error) {
      console.error(error);
      alert("Error Occured during Delete");
    } finally {
      setLoading(false);
    }
  };

  // ... (JSX rendering logic needs to be updated to handle loading state) ...
  
  if (loading) return <Loading />;
  if (!isAuthenticated) return <p>Please login to view your grievances.</p>;

  // ... (Return JSX table structure, using updated logic)
  
  return (
    <>
      <div
        className={ props.visible == "view" ? "p-4 view-grievance dashboard w-full md:w-3/4 h-100 pt-10" : "hidden" }
      >
        <h1 className="text-center text-4xl md:text-7xl font-semibold">
          MY GRIEVANCES
        </h1>
        {/* ... (Table Structure remains similar, but uses the new functions) ... */}
      </div>
    </>
  );
}