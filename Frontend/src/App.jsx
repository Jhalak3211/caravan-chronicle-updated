import React from "react";
import CitizenDashboard from "./assets/components/CitizenDashboard.jsx";
import AdminPage from "./assets/components/AdminPage.jsx";
import Login from "./assets/components/Login.jsx";

function App() {
  return (
    <div>
      <Login />
      <CitizenDashboard />
      <AdminPage />
    </div>
  );
}

export default App;
