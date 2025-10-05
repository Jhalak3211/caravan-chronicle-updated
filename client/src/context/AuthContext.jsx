// client/src/context/AuthContext.jsx

import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import jwtDecode from 'jwt-decode'; // Remember to install this package

// 1. Create the Context
const AuthContext = createContext();

// Custom hook for simpler component access
export const useAuth = () => useContext(AuthContext);

const API_URL = "http://localhost:5000/api";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Check local storage for token on initial load
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                // Decode token to get user role/id
                const decodedUser = jwtDecode(token).user; 
                setUser(decodedUser);
            } catch (e) {
                // Invalid token (e.g., tampered with), clear it
                localStorage.removeItem('token');
            }
        }
        setIsLoading(false);
    }, []);

    // 1. LOGIN Function: Calls backend API and updates state
    const login = async (identifier, password) => {
        setIsLoading(true);
        try {
            const res = await axios.post(`${API_URL}/auth/login`, { identifier, password });
            
            const token = res.data.token;
            localStorage.setItem('token', token);
            
            const decodedUser = jwtDecode(token).user;
            setUser(decodedUser);
            setIsLoading(false);
            return true;
        } catch (error) {
            setIsLoading(false);
            throw error; 
        }
    };
    
    // 2. LOGOUT Function
    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    const contextData = {
        user: user,
        isAuthenticated: !!user,
        isLoading: isLoading,
        login: login,
        logout: logout,
    };

    return (
        <AuthContext.Provider value={contextData}>
            {children}
        </AuthContext.Provider>
    );
};