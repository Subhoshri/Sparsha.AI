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
  const [page, setPage]   = useState("landing");
  // demo mode — bypasses Firebase entirely
  const [demoRole, setDemoRole] = useState(null); // "patient" | "doctor" | null

  // Spinner while Firebase checks auth state on page load
  if (loading) return <LoadingScreen />;

  // ── Demo mode (no Firebase needed) ──────────────────────────────
  if (demoRole === "patient") {
    return <PatientDashboard onLogout={() => setDemoRole(null)} demo />;
  }
  if (demoRole === "doctor") {
    return <DoctorDashboard onLogout={() => setDemoRole(null)} demo />;
  }

  // ── Real Firebase auth ───────────────────────────────────────────
  if (user && profile) {
    return profile.role === "doctor"
      ? <DoctorDashboard onLogout={() => {}} />
      : <PatientDashboard onLogout={() => {}} />;
  }

  // ── Public pages ─────────────────────────────────────────────────
  if (page === "landing") return <LandingPage navigate={setPage} />;
  if (page === "login")   return <LoginPage navigate={setPage} onDemo={setDemoRole} />;

  return <NotFoundPage navigate={setPage} />;
}