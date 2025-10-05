import React from "react";
import CitizenDashboard from "./CitizenDashboard";  
import AdminPage from "./adminpage";  
import StaffDashBoard from "./staffDashBoard";

function App() {
  return (
    <div>
      <CitizenDashboard/>  
      <AdminPage/> 
      <StaffDashBoard/>
    </div>
  );
}
export default App;