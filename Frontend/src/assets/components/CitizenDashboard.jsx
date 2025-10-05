import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";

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
    <div className="min-h-screen bg-[#2E2E2E] flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-[#1C1C1C] shadow-lg rounded-xl p-6 space-y-4">
        <h1 className="text-2xl font-bold text-[#FFFFFF] text-center">Citizen Dashboard</h1>

        <div>
          <label className="block font-medium mb-1 text-[#FFFFFF]">Upload Photo</label>
          <input  type="file" accept="image/*" onChange={handleImageChange} />
          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="Preview"
              className="mt-3 w-full h-48 object-cover rounded-lg border"
            />
          )}
        </div>

        <div>
          <label className="block font-medium mb-1 text-[#FFFFFF]">Describe Problem</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write your problem here..."
            className="w-full border rounded-lg p-2 border-1 text-[#FFFFFF]"
          />
        </div>

        <div>
          <label className="block font-medium mb-1 text-[#FFFFFF]">Location</label>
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
              className="flex-1 border border-1 rounded-lg p-2 text-[#FFFFFF]"
            />
           <button
            onClick={getLocation}
            className="px-4 py-2 bg-gradient-to-r from-[#4A00E0] to-[#8E2DE2] text-white w-[26px] rounded-lg flex items-center justify-center"
            >
           <FontAwesomeIcon icon={faLocationDot} className="mr-2" />
            </button>
          </div>
        </div>

        <button
          className="w-full bg-gradient-to-r from-[#4A00E0] to-[#8E2DE2] text-[#FFFFFF] p-2 rounded-lg mt-4"
          onClick={handleSubmit}
        >
          Submit Problem
        </button>
      </div>
    </div>
  );
}
