import { useState } from "react";
import axios from "axios";

export default function ComplaintForm() {
  const [data, setData] = useState({ title: "", description: "", latitude: "", longitude: "" });
  const [photo, setPhoto] = useState(null);

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const formData = new FormData();
    Object.entries(data).forEach(([key, val]) => formData.append(key, val));
    if (photo) formData.append("photo", photo);

    await axios.post("http://localhost:5000/api/complaints", formData, {
      headers: { Authorization: `Bearer ${token}` },
    });

    alert("Complaint submitted!");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4">
      <input name="title" placeholder="Title" onChange={handleChange} />
      <textarea name="description" placeholder="Description" onChange={handleChange} />
      <input name="latitude" placeholder="Latitude" onChange={handleChange} />
      <input name="longitude" placeholder="Longitude" onChange={handleChange} />
      <input type="file" onChange={(e) => setPhoto(e.target.files[0])} />
      <button>Submit</button>
    </form>
  );
}


