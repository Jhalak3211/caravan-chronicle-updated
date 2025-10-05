import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer"; 
import { NavLink, useNavigate } from "react-router-dom";
import Loading from "./Loading";

// 1. IMPORT THE GLOBAL AUTH HOOK
import { useAuth } from '../context/AuthContext.jsx'; 


function Login(props) {
  // Destructure login and the user object from the context
  const { login, user } = useAuth(); // <--- NEW
  
  const [loginData, setLoginData] = React.useState({email: "", password: ""});
  const [userRole, setUserRole] = React.useState("Citizen"); // Renamed 'user' to 'userRole' to avoid confusion with context 'user'
  const [loading, setLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  
  const navigate = useNavigate();

  function handleChange(e) {
    setLoginData({...loginData, [e.target.name]: e.target.value});
  }

  function handleRadio(e) {
    setUserRole(e.target.value); // Use the new state name
  }
  
  // 2. SIMPLIFIED handleSubmit using the context's login function
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    if (loginData.email === "" || loginData.password === "") {
      setLoading(false);
      alert("Please fill all the fields");
      return; // Stop execution if fields are empty
    }

    try {
      // The backend only uses email/password, so we only need to pass the identifier and password.
      // The backend will check the user's role from the JWT payload.
      await login(loginData.email, loginData.password);

      // 3. LOGIC SIMPLIFICATION: Redirect based on the role stored in the context
      if (userRole === "Citizen") {
        navigate("/userpage");
      } else if (userRole === "Officer") {
        navigate("/adminpage"); // Or whichever specific route is for Officers
      } else if (userRole === "Admin") {
        navigate("/MainAdminPage");
      }
      
    } catch (error) {
      console.error("Login failed:", error);
      if (error.response?.status === 401 || error.response?.status === 400) {
        alert("Invalid Credentials");
      } else {
        alert("An unexpected error occurred. Try again later.");
      }
    } finally {
      setLoading(false);
    }
  }

  function forgotPassword() {
    navigate("/ForgotPassword");
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      {/* Ensure you wrap the button in a <form onSubmit={handleSubmit}> tag */}
      {/* ... (JSX Structure remains mostly the same) ... */}

      {/* The main sign-in button must be part of a form or call handleSubmit correctly */}
      <form onSubmit={handleSubmit}> 
        {/* ... Email, Password, and Radio Inputs go inside the form ... */}
        
        <div className="mt-6 flex justify-center ">
          <button
            type="submit" // <--- CRITICAL: Ensures form submit handler runs
            className="w-1/2 hover:animate-bounce px-4 py-2 text-white bg-light-green rounded-md"
          >
            Sign in
          </button>
          {loading && <Loading />}
        </div>
      </form>
      {/* ... (rest of the JSX) ... */}
    </>
  );
}