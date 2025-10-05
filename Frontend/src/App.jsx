import React from "react";
import CitizenDashboard from "./CitizenDashboard";  
<<<<<<< HEAD:src/App.jsx
import AdminPage from "./adminpage";  
import StaffDashBoard from "./staffDashBoard";
=======
import AdminPage from "./AdminPage";  
import Login from "./Login";
>>>>>>> e09128bf1e6723e57271926e4271f455c65919d7:Frontend/src/App.jsx

function App() {
  return (
    <div>
      <Login/>
      <CitizenDashboard/>  
      <AdminPage/> 
      <StaffDashBoard/>
    </div>
  );
}
export default App;