import React, { useState } from "react";

export default function CitizenDashboard() {
  const [image, setImage] = useState(null);
  const [text, setText] = useState("");
  const [location, setLocation] = useState({ lat: "", lon: "" });

  const handleImageChange = (e) => {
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
        },
        (err) => {
          alert("Unable to fetch location");
          console.error(err);
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Problem Submitted:", { image, text, location });
    alert("Problem submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-xl p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center">Citizen Dashboard</h1>

        <div>
          <label className="block font-medium mb-1">Upload Photo</label>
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
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write your problem here..."
            className="w-full border rounded-lg p-2"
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
                  : ""
              }
              readOnly
              placeholder="Click button to fetch location"
              className="flex-1 border rounded-lg p-2"
            />
            <button
              onClick={getLocation}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
            </button>
          </div>
        </div>

        <button
          className="w-full bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg"
          onClick={handleSubmit}
        >
          Submit Problem
        </button>
      </div>
    </div>
  );
}
