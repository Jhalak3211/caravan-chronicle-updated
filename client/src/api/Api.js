// client/src/api/Api.js

import axios from 'axios';

// Function to create an authenticated Axios instance
const createAuthenticatedApi = () => {
    const token = localStorage.getItem('token');
    
    const api = axios.create({
        baseURL: 'http://localhost:5000/api',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    // Interceptor: Adds the JWT token to the header before sending the request
    api.interceptors.request.use(config => {
        if (token) {
            config.headers['x-auth-token'] = token;
        }
        return config;
    }, error => {
        return Promise.reject(error);
    });

    return api;
};

export default createAuthenticatedApi;