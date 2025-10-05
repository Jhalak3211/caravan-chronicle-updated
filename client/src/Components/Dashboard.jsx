import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import pfp from "../Images/pfp.png";

// 1. IMPORT THE GLOBAL AUTH HOOK
import { useAuth } from '../context/AuthContext.jsx'; 


export default function Dashboard(props){
  const navigate = useNavigate();
  const { logout } = useAuth(); // 👈 ACCESS THE LOGOUT FUNCTION AND USER STATE

  // 2. UPDATED LOGOUT HANDLER
  function handleLogout(){
    logout(); // Calls the function to clear localStorage AND reset global user state
    navigate("/userlogin");
  }
  
    return (
      <div className="dashboard w-1/4 h-100 bg-dark-blue pt-16 hidden md:block ">
        {/* ... (Existing JSX content remains the same) ... */}
        
        {/* The current implementation relies on props, which is less ideal but we will keep for now */}
        <h3
          className="mb-4 text-white text-center text-2xl w-4/5 rounded-md mx-auto p-3 cursor-pointer" 
          onClick={handleLogout} // Calls the context-based logout
        >
          LOGOUT
        </h3>
      </div>
    );
}