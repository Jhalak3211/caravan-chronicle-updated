// client/src/CitizenDashboard.jsx

import React, { useState } from "react";
// Import the utility that automatically handles the JWT token
import createAuthenticatedApi from '../api/Api.js'; 

export default function CitizenDashboard() {
  const [image, setImage] = useState(null);
  // Renamed 'text' to 'description' for clarity and backend alignment
  const [description, setDescription] = useState(""); 
  const [location, setLocation] = useState({ lat: "", lon: "" });
  const [isSubmitting, setIsSubmitting] = useState(false); 

  const handleImageChange = (e) => {
    // Only capture the file object
    setImage(e.target.files[0]);
  };

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
          });
          // NOTE: We replace alert() with console.log() per guidelines
          console.log("Location fetched successfully!"); 
        },
        (err) => {
          console.error("Unable to fetch location:", err);
        }
      );
    } else {
      console.log("Geolocation is not supported by this browser.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // --- CRITICAL CLIENT-SIDE VALIDATION ---
    if (!description || !location.lat || !location.lon) {
        console.log("Validation Failed: Please describe the problem and fetch the location.");
        // We stop here if required fields are missing
        return; 
    }

    setIsSubmitting(true);
    
    // CRITICAL STEP 1: Create the FormData object for file upload
    const formData = new FormData();
    
    // Append form data fields
    // We use the description's start as the 'title' since no specific title field exists in JSX
    formData.append('title', description.substring(0, 50)); 
    formData.append('description', description);
    formData.append('latitude', location.lat);
    formData.append('longitude', location.lon);
    
    // CRITICAL STEP 2: Append the image file using the required key 'photo'
    if (image) {
        // The key 'photo' MUST match the server's upload.single('photo')
        formData.append('photo', image); 
    }

    try {
        // CRITICAL STEP 3: Use the authenticated API instance
        const api = createAuthenticatedApi();
        
        const res = await api.post('/complaints', formData);

        console.log(`Problem submitted successfully! Tracking ID: ${res.data.complaint._id}`);
        
        // Reset form after successful submission
        setDescription('');
        setImage(null);
        setLocation({ lat: "", lon: "" });
        
        // Inform user (using console or a better UI notification)
        console.log("Grievance Filed. Status: OPEN.");

    } catch (error) {
        const errorMsg = error.response?.data?.msg || "Submission failed. Please check network and login.";
        console.error("Submission failed:", errorMsg, error);
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-xl p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center">Citizen Dashboard</h1>

        <form onSubmit={handleSubmit}> 
            <div>
              <label className="block font-medium mb-1">Upload Photo</label>
              {/* Ensure this is NOT inside a conditional block */}
              <input type="file" accept="image/*" onChange={handleImageChange} /> 
              {image && (
                <img
                  src={URL.createObjectURL(image)}
                  alt="Preview"
                  className="mt-3 w-full h-48 object-cover rounded-lg border"
                />
              )}
            </div>

            <div>
              <label className="block font-medium mb-1">Describe Problem</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write your problem here..."
                className="w-full border rounded-lg p-2"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Location</label>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={
                    location.lat && location.lon
                      ? `${location.lat}, ${location.lon}`
                      : "Location not set"
                  }
                  readOnly
                  placeholder="Click button to fetch location"
                  className="flex-1 border rounded-lg p-2"
                  required // Make sure location data is required
                />
                <button
                  type="button" 
                  onClick={getLocation}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Fetch GPS
                </button>
              </div>
            </div>

            <button
              type="submit" 
              className="w-full bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg transition"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Problem"}
            </button>
        </form>
      </div>
    </div>
  );
}
