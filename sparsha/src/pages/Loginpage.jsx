import { useState } from "react";
import "./LoginPage.css";

export default function LoginPage({ onLogin, navigate }) {
  const [role, setRole] = useState("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login"); // login | signup

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(role);
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-left-inner">
          <button className="back-btn" onClick={() => navigate("landing")}>← Back</button>
          <div className="nav-logo" style={{fontSize:"1.8rem", marginBottom:"2rem"}}>
            SPARSHA<span style={{color:"var(--rose)"}}>.AI</span>
          </div>
          <h2 className="login-tagline">Smart Early Prediction of GDM &amp; Dysarthria</h2>
          <div className="login-features">
            {["AI-powered GDM risk assessment", "Voice-based dysarthria screening", "Child neuro risk prediction", "Explainable AI results"].map((f, i) => (
              <div key={i} className="login-feature">
                <span className="lf-check">✓</span> {f}
              </div>
            ))}
          </div>
        </div>
        <div className="login-left-blob" />
      </div>

      <div className="login-right">
        <div className="login-box">
          <h2 className="login-title">{mode === "login" ? "Welcome back" : "Create account"}</h2>
          <p className="login-sub">{mode === "login" ? "Log in to your SPARSHA.AI account" : "Get started with SPARSHA.AI"}</p>

          {/* Role Selector */}
          <div className="role-selector">
            <button
              className={`role-btn ${role === "patient" ? "active" : ""}`}
              onClick={() => setRole("patient")}
            >
              <span>🤱</span> Patient
            </button>
            <button
              className={`role-btn ${role === "doctor" ? "active" : ""}`}
              onClick={() => setRole("doctor")}
            >
              <span>👨‍⚕️</span> Doctor
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === "signup" && (
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="e.g. Priya Sharma" required />
              </div>
            )}
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email" placeholder="you@example.com"
                value={email} onChange={e => setEmail(e.target.value)} required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password" placeholder="••••••••"
                value={password} onChange={e => setPassword(e.target.value)} required
              />
            </div>
            {mode === "signup" && role === "patient" && (
              <div className="form-group">
                <label>Pregnancy Week</label>
                <input type="number" placeholder="e.g. 20" min="1" max="42" />
              </div>
            )}
            <button type="submit" className="btn btn-primary" style={{width:"100%", justifyContent:"center", marginTop:"0.5rem"}}>
              {mode === "login" ? "Log In →" : "Create Account →"}
            </button>
          </form>

          <div className="login-divider"><span>or</span></div>

          <button className="btn btn-secondary" style={{width:"100%", justifyContent:"center"}} onClick={() => onLogin(role)}>
            Continue as Demo {role === "doctor" ? "Doctor" : "Patient"}
          </button>

          <p className="login-switch">
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setMode(mode === "login" ? "signup" : "login")}>
              {mode === "login" ? "Sign Up" : "Log In"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}