import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import JobSeekerDashboard from "./pages/JobSeekerDashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/employer" element={role === "employer" ? <EmployerDashboard /> : <Navigate to="/login" />} />
        <Route path="/seeker" element={role === "seeker" ? <JobSeekerDashboard /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}
export default App;

