import { useState } from "react";

export default function AdminPage() {
  const [complaints, setComplaints] = useState([
    { id: 1, type: "Water", date: "2025-10-01", status: "Pending", description: "Leak in caravan water pipe" },
    { id: 2, type: "Garbage", date: "2025-10-02", status: "In Progress", description: "Garbage pile up behind tent" },
    { id: 3, type: "Pathway", date: "2025-10-02", status: "Resolved", description: "Damaged wooden pathway near main stage" },
  ]);

  const [filterType, setFilterType] = useState("");
  const [filterDate, setFilterDate] = useState("");

  const filteredComplaints = complaints.filter((c) => {
    return (
      (filterType ? c.type === filterType : true) &&
      (filterDate ? c.date === filterDate : true)
    );
  });

  const updateStatus = (id, newStatus) => {
    setComplaints(
      complaints.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 space-y-6">

      <h1 className="text-3xl font-bold">🎪 Circus Grievance Admin</h1>

      {/* Filters */}
      <div className="flex gap-4 items-center flex-wrap">
        <div>
          <label className="block text-sm font-medium mb-1">Filter by Date</label>
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="border rounded p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Filter by Type</label>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="border rounded p-2"
          >
            <option value="">All</option>
            <option value="Water">Water</option>
            <option value="Garbage">Garbage</option>
            <option value="Pathway">Pathway</option>
          </select>
        </div>
      </div>

      {/* Complaints Table */}
      <div className="border rounded-lg shadow p-4 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2">ID</th>
              <th className="p-2">Type</th>
              <th className="p-2">Date</th>
              <th className="p-2">Description</th>
              <th className="p-2">Status</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredComplaints.map((c) => (
              <tr key={c.id} className="border-b">
                <td className="p-2">{c.id}</td>
                <td className="p-2">{c.type}</td>
                <td className="p-2">{c.date}</td>
                <td className="p-2">{c.description}</td>
                <td className="p-2">{c.status}</td>
                <td className="p-2 flex gap-2">
                  <button
                    className="px-3 py-1 rounded bg-yellow-500 text-white text-sm"
                    onClick={() => updateStatus(c.id, "In Progress")}
                  >
                    In Progress
                  </button>
                  <button
                    className="px-3 py-1 rounded bg-green-600 text-white text-sm"
                    onClick={() => updateStatus(c.id, "Resolved")}
                  >
                    Resolve
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
