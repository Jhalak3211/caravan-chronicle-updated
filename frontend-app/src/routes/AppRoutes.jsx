import { Routes, Route } from "react-router-dom";
import Login from "../components/pages/auth/Login";
import Register from "../components/pages/auth/Register";
import CitizenDashboard from "../components/pages/Citizen/CitizenDashboard";
import StaffDashboard from "../components/pages/Staff/StaffDashboard";
import AdminDashboard from "../components/pages/Admin/AdminDashboard";
import ProtectedRoute from "../components/protectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Role-based dashboards */}
      <Route
        path="/complaint"
        element={
          <ProtectedRoute allowedRoles={["citizen"]}>
            <ComplaintForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff-dashboard"
        element={
          <ProtectedRoute allowedRoles={["officer"]}>
            <StaffDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
