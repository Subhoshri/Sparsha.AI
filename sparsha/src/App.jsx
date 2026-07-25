import { useAuth } from "./context/AuthContext";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import NotFoundPage from "./pages/NotFoundPage";
import LoadingScreen from "./components/LoadingScreen";
import "./styles/global.css";
import { useState } from "react";

export default function App() {
  const { user, profile, loading } = useAuth();
  const [page, setPage] = useState("landing");

  // Spinner while Firebase checks auth state on page load
  if (loading) return <LoadingScreen />;

  // If logged in, route to correct dashboard (ignores page state)
  if (user && profile) {
    return profile.role === "doctor"
      ? <DoctorDashboard />
      : <PatientDashboard />;
  }

  // Public pages
  if (page === "landing") return <LandingPage navigate={setPage} />;
  if (page === "login")   return <LoginPage navigate={setPage} />;

  return <NotFoundPage navigate={setPage} />;
}