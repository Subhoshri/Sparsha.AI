import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import LandingPage from "./pages/LandingPage";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import "./styles/global.css";

export default function App() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);

  const navigate = (p) => setPage(p);

  const handleLogin = (role) => {
    setUser({ role });
    setPage(role === "doctor" ? "doctor" : "patient");
  };

  const handleLogout = () => {
    setUser(null);
    setPage("landing");
  };

  return (
    <div className="app">
      {page === "landing" && <LandingPage navigate={navigate} />}
      {page === "login" && <LoginPage onLogin={handleLogin} navigate={navigate} />}
      {page === "patient" && <PatientDashboard onLogout={handleLogout} navigate={navigate} />}
      {page === "doctor" && <DoctorDashboard onLogout={handleLogout} navigate={navigate} />}
    </div>
  );
}