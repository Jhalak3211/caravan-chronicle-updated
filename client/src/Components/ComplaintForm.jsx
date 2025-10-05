// client/src/components/ComplaintForm.jsx (Conceptual Submission Handler)

import React, { useState } from 'react';
import createAuthenticatedApi from '../api/Api.js'; // Import the authenticated API utility

const ComplaintForm = () => {
    // State to handle file input
    const [file, setFile] = useState(null); 
    // State to handle text inputs (Title, Location, etc.)
    const [formData, setFormData] = useState({ title: '', description: '', latitude: '', longitude: '' });

    const handleFileChange = (e) => {
        setFile(e.target.files[0]); // Capture the selected file object
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();

        // CRITICAL STEP 1: Create the FormData object
        const formPayload = new FormData();
        formPayload.append('title', formData.title);
        formPayload.append('description', formData.description);
        formPayload.append('latitude', formData.latitude);
        formPayload.append('longitude', formData.longitude);
        
        // CRITICAL STEP 2: Append the file using the key 'photo' 
        // This key MUST match the server's upload.single('photo')
        if (file) {
            formPayload.append('photo', file); 
        }

        try {
            // CRITICAL STEP 3: Use the authenticated API instance
            const api = createAuthenticatedApi();
            
            // Axios will automatically set the 'Content-Type' to 'multipart/form-data'
            const res = await api.post('/complaints', formPayload, {
                // No need to manually add JWT, API utility handles it!
            });

            alert('Complaint Submitted Successfully! ID: ' + res.data.complaint._id);
        } catch (error) {
            console.error("Submission failed:", error.response.data);
            alert("Submission failed. Check token/credentials.");
        }
    };
    
    // ... (Your JSX form structure goes here)
    return (
        <form onSubmit={handleSubmit} /* Ensure input fields are handled (text and file) */ >
            {/* Example File Input: */}
            <input type="file" name="photo" onChange={handleFileChange} required />
            {/* Example Text Input: */}
            <input type="text" name="title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
            {/* ... other inputs ... */}
            <button type="submit">Submit Complaint</button>
        </form>
    );
};

export default ComplaintForm;