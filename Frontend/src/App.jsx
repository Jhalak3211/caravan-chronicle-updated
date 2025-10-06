import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Register from "./components/Register.jsx";
import Login from "./components/Login.jsx";
import ComplaintForm from "./components/ComplaintForm.jsx";

function App() {
  return (
    <Router>
      <nav className="p-4 bg-gray-800 text-white flex gap-4">
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
        <Link to="/complaint">Submit Complaint</Link>
      </nav>

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/complaint" element={<ComplaintForm />} />
      </Routes>
    </Router>
  );
}

export default App;
