import { useState } from "react";
import "./Dashboard.css";

const PATIENTS = [
  { id: 1, name: "Priya Sharma", age: 28, week: 24, gdm: 72, neuro: 40, dysarthria: 38, status: "High Risk" },
  { id: 2, name: "Ananya Roy", age: 31, week: 18, gdm: 34, neuro: 19, dysarthria: 15, status: "Low Risk" },
  { id: 3, name: "Meena Patel", age: 26, week: 32, gdm: 55, neuro: 31, dysarthria: 47, status: "Moderate" },
  { id: 4, name: "Sunita Devi", age: 38, week: 20, gdm: 81, neuro: 58, dysarthria: 22, status: "High Risk" },
  { id: 5, name: "Kavita Singh", age: 24, week: 12, gdm: 18, neuro: 10, dysarthria: 8, status: "Low Risk" },
];

const TABS = ["Overview", "Patient List", "Decision Support"];

function RiskBadge({ val }) {
  const cat = val < 30 ? "low" : val < 60 ? "medium" : "high";
  const label = val < 30 ? "Low" : val < 60 ? "Moderate" : "High";
  return <span className={`risk-badge risk-${cat}`}>{label} ({val}%)</span>;
}

export default function DoctorDashboard({ onLogout }) {
  const [tab, setTab] = useState("Overview");
  const [selected, setSelected] = useState(null);

  const highRisk = PATIENTS.filter(p => p.gdm >= 60).length;
  const moderate = PATIENTS.filter(p => p.gdm >= 30 && p.gdm < 60).length;
  const lowRisk = PATIENTS.filter(p => p.gdm < 30).length;

  return (
    <div className="dashboard">
      <nav className="nav">
        <div className="nav-logo">SPARSHA<span>.AI</span></div>
        <div className="nav-links">
          {TABS.map(t => (
            <button key={t} className={`nav-btn ghost ${tab === t ? "tab-active" : ""}`} onClick={() => setTab(t)}>{t}</button>
          ))}
          <button className="nav-btn solid" onClick={onLogout}>Log Out</button>
        </div>
      </nav>

      <div className="dash-body">
        {/* ── OVERVIEW ── */}
        {tab === "Overview" && (
          <div className="dash-section">
            <h1 className="section-title">Doctor Dashboard</h1>
            <p className="section-sub" style={{marginBottom:"2rem"}}>AI-powered decision support for your patients' GDM and dysarthria risk.</p>
            <div className="grid-3">
              <div className="card dash-stat-card high">
                <div className="dsc-icon">🔴</div>
                <div className="dsc-label">High Risk Patients</div>
                <div className="dsc-value" style={{color:"#dc2626"}}>{highRisk}</div>
                <div className="dsc-cta">Needs immediate attention</div>
              </div>
              <div className="card dash-stat-card med">
                <div className="dsc-icon">🟡</div>
                <div className="dsc-label">Moderate Risk</div>
                <div className="dsc-value" style={{color:"#d97706"}}>{moderate}</div>
                <div className="dsc-cta">Monitor closely</div>
              </div>
              <div className="card dash-stat-card low">
                <div className="dsc-icon">🟢</div>
                <div className="dsc-label">Low Risk</div>
                <div className="dsc-value" style={{color:"#059669"}}>{lowRisk}</div>
                <div className="dsc-cta">Routine follow-up</div>
              </div>
            </div>
            <div className="info-banner" style={{marginTop:"1.5rem"}}>
              <div className="ib-icon"></div>
              <div>AI Models Active: <strong>XGBoost · Random Forest · CNN · Ensemble</strong> &nbsp;|&nbsp; Explainability: <strong>SHAP · LIME</strong></div>
            </div>
          </div>
        )}

        {/* ── PATIENT LIST ── */}
        {tab === "Patient List" && (
          <div className="dash-section">
            <h1 className="section-title">Patient Risk Overview</h1>
            <p className="section-sub" style={{marginBottom:"1.5rem"}}>Click a patient to see their full AI-generated report.</p>
            <div className="card" style={{padding:0, overflow:"hidden"}}>
              <table className="patient-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Age</th>
                    <th>Week</th>
                    <th>GDM Risk</th>
                    <th>Neuro Risk</th>
                    <th>Dysarthria</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {PATIENTS.map(p => (
                    <tr key={p.id} className={selected?.id === p.id ? "selected-row" : ""}>
                      <td><strong>{p.name}</strong></td>
                      <td>{p.age}</td>
                      <td>{p.week}</td>
                      <td><RiskBadge val={p.gdm} /></td>
                      <td><RiskBadge val={p.neuro} /></td>
                      <td><RiskBadge val={p.dysarthria} /></td>
                      <td>
                        <button className="nav-btn solid" style={{fontSize:"0.8rem", padding:"0.3rem 0.8rem"}} onClick={() => { setSelected(p); setTab("Decision Support"); }}>
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── DECISION SUPPORT ── */}
        {tab === "Decision Support" && (
          <div className="dash-section">
            <h1 className="section-title">Decision Support</h1>
            {!selected ? (
              <div className="empty-state">
                <div style={{fontSize:"3rem"}}>🩺</div>
                <p>Select a patient from the Patient List to view their AI report here.</p>
                <button className="btn btn-primary" onClick={() => setTab("Patient List")}>View Patients →</button>
              </div>
            ) : (
              <div>
                <div className="patient-header card">
                  <div>
                    <h2>{selected.name}</h2>
                    <p style={{color:"var(--muted)"}}>Age {selected.age} · Pregnancy Week {selected.week}</p>
                  </div>
                  <button className="btn btn-secondary" onClick={() => setSelected(null)}>← Change Patient</button>
                </div>
                <div className="grid-3" style={{marginTop:"1.25rem"}}>
                  {[
                    { label: "GDM Risk", val: selected.gdm, icon: "🩺" },
                    { label: "Dysarthria Risk", val: selected.dysarthria, icon: "🎙️" },
                    { label: "Child Neuro Risk", val: selected.neuro, icon: "🧠" },
                  ].map((r, i) => (
                    <div className="card" key={i} style={{textAlign:"center"}}>
                      <div style={{fontSize:"2rem"}}>{r.icon}</div>
                      <div style={{fontFamily:"var(--font-display)", fontSize:"2.5rem", fontWeight:900,
                        color: r.val < 30 ? "#059669" : r.val < 60 ? "#d97706" : "#dc2626"}}>
                        {r.val}%
                      </div>
                      <div style={{fontWeight:600}}>{r.label}</div>
                      <RiskBadge val={r.val} />
                    </div>
                  ))}
                </div>
                <div className="card shap-card" style={{marginTop:"1.25rem"}}>
                  <h3>SHAP Feature Importance</h3>
                  <p style={{color:"var(--muted)", fontSize:"0.9rem", marginBottom:"1rem"}}>Key risk drivers for this patient:</p>
                  {[
                    { factor: "Fasting Glucose", val: Math.round(selected.gdm * 0.45) },
                    { factor: "BMI", val: Math.round(selected.gdm * 0.30) },
                    { factor: "Family History", val: Math.round(selected.gdm * 0.15) },
                    { factor: "Age", val: Math.round(selected.gdm * 0.10) },
                  ].map((f, i) => (
                    <div key={i} className="shap-row">
                      <div className="shap-label">{f.factor}</div>
                      <div className="shap-bar-wrap">
                        <div className="shap-bar" style={{width:`${Math.min(f.val * 2, 100)}%`, background: f.val > 25 ? "var(--rose)" : "var(--teal)"}} />
                      </div>
                      <div className="shap-val">{f.val}%</div>
                    </div>
                  ))}
                </div>
                <div className="card" style={{marginTop:"1.25rem", background:"#f0fdfa"}}>
                  <h3>AI-Generated Clinical Suggestions</h3>
                  <ul style={{marginTop:"0.75rem", paddingLeft:"1.25rem", color:"var(--muted)", lineHeight:"2"}}>
                    {selected.gdm > 60 && <li>Order Oral Glucose Tolerance Test (OGTT) immediately</li>}
                    {selected.gdm > 50 && <li>Refer to endocrinologist for glucose management</li>}
                    {selected.dysarthria > 40 && <li>Refer child for speech-language pathology evaluation post-birth</li>}
                    {selected.neuro > 40 && <li>Schedule pediatric neurology follow-up at 6 months</li>}
                    <li>Monthly prenatal monitoring recommended</li>
                    <li>Nutritional counseling and lifestyle modification program</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}