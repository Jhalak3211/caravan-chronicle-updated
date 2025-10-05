import React from "react";
import CitizenDashboard from "./CitizenDashboard";  
import AdminPage from "./AdminPage";  
import Login from "./Login";

function App() {
  return (
    <div>
      <Login/>
      <CitizenDashboard/>  
      <AdminPage/> 
    </div>
  );
}

export default App;