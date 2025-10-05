import React, { useState } from "react";
import { FaFilter, FaFileExport, FaMapMarkerAlt, FaClock } from "react-icons/fa";

export default function StaffDashBoard() {
  const [filters, setFilters] = useState({
    type: "",
    urgency: "",
    status: "",
    date: "",
  });

  const complaints = [
    {
      id: 101,
      citizen: "Rahul Sharma",
      area: "Sector 12",
      type: "Water Leakage",
      urgency: "High",
      status: "Open",
      date: "2025-10-03",
    },
    {
      id: 102,
      citizen: "Priya Verma",
      area: "Zone 5",
      type: "Road Damage",
      urgency: "Medium",
      status: "In Progress",
      date: "2025-10-02",
    },
    {
      id: 103,
      citizen: "Amit Patel",
      area: "Sector 7",
      type: "Garbage",
      urgency: "Low",
      status: "Resolved",
      date: "2025-09-30",
    },
  ];

  const filteredComplaints = complaints.filter((c) => {
    return (
      (!filters.type || c.type === filters.type) &&
      (!filters.urgency || c.urgency === filters.urgency) &&
      (!filters.status || c.status === filters.status)
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-br bg-gray-900 via-[#1b1f3b] to-[#2a2d43] text-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-blue-300">
        Municipal Complaint Dashboard
      </h1>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: "Open Complaints", count: 8, color: "bg-red-600" },
          { title: "In Progress", count: 5, color: "bg-yellow-500" },
          { title: "Resolved", count: 12, color: "bg-green-600" },
          { title: "High Urgency", count: 3, color: "bg-blue-600" },
        ].map((card) => (
          <div
            key={card.title}
            className={`p-6 rounded-2xl shadow-lg ${card.color} text-center transform hover:scale-105 transition`}
          >
            <h2 className="text-xl font-semibold">{card.title}</h2>
            <p className="text-3xl font-bold mt-2">{card.count}</p>
          </div>
        ))}
      </div>

      {/* Filter Section */}
      <div className="bg-[#222437] p-6 rounded-2xl shadow-md mb-10">
        <div className="flex items-center mb-4 text-gray-300">
          <FaFilter className="mr-2 text-blue-400" /> <span>Filter Complaints</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <select
            className="p-3 rounded-lg bg-[#1c1f33] border border-gray-600"
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          >
            <option value="">Type</option>
            <option>Water Leakage</option>
            <option>Road Damage</option>
            <option>Garbage</option>
          </select>

          <select
            className="p-3 rounded-lg bg-[#1c1f33] border border-gray-600"
            onChange={(e) => setFilters({ ...filters, urgency: e.target.value })}
          >
            <option value="">Urgency</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <select
            className="p-3 rounded-lg bg-[#1c1f33] border border-gray-600"
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="">Status</option>
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>

          <input
            type="date"
            className="p-3 rounded-lg bg-[#1c1f33] border border-gray-600"
            onChange={(e) => setFilters({ ...filters, date: e.target.value })}
          />
        </div>
      </div>

      {/* Complaint Table */}
      <div className="bg-[#1c1f33] p-6 rounded-2xl shadow-md overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-gray-400 border-b border-gray-700">
            <tr>
              <th className="text-left p-3">ID</th>
              <th className="text-left p-3">Citizen</th>
              <th className="text-left p-3">Area</th>
              <th className="text-left p-3">Type</th>
              <th className="text-left p-3">Urgency</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredComplaints.map((c) => (
              <tr
                key={c.id}
                className="border-b border-gray-700 hover:bg-[#2b3050] transition"
              >
                <td className="p-3">{c.id}</td>
                <td className="p-3">{c.citizen}</td>
                <td className="p-3 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-blue-400" /> {c.area}
                </td>
                <td className="p-3">{c.type}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      c.urgency === "High"
                        ? "bg-red-600 text-white"
                        : c.urgency === "Medium"
                        ? "bg-yellow-500 text-black"
                        : "bg-green-600 text-white"
                    }`}
                  >
                    {c.urgency}
                  </span>
                </td>
                <td className="p-3">{c.status}</td>
                <td className="p-3 flex items-center gap-2">
                  <FaClock className="text-gray-400" /> {c.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Export Button */}
      <div className="mt-6 flex justify-end">
        <button className="flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg shadow-lg">
          <FaFileExport /> Export Report
        </button>
      </div>
    </div>
  );
}
