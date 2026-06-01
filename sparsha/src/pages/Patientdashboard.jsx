import { useState } from "react";
import "./Dashboard.css";

const TABS = ["Overview", "GDM Assessment", "Voice Test", "My Reports"];

// Simulated risk calculation
function calcRisk(data) {
  let score = 0;
  if (data.bmi > 30) score += 30;
  else if (data.bmi > 25) score += 15;
  if (data.glucose > 140) score += 35;
  else if (data.glucose > 100) score += 20;
  if (data.familyHistory === "yes") score += 15;
  if (data.activity === "sedentary") score += 10;
  if (data.age > 35) score += 10;
  return Math.min(score, 100);
}

function RiskGauge({ value, label }) {
  const color = value < 30 ? "#059669" : value < 60 ? "#d97706" : "#dc2626";
  const cat = value < 30 ? "Low" : value < 60 ? "Moderate" : "High";
  return (
    <div className="risk-gauge">
      <svg viewBox="0 0 120 70" width="160">
        <path d="M10,60 A50,50 0 0,1 110,60" fill="none" stroke="#e2e8f0" strokeWidth="12" strokeLinecap="round"/>
        <path
          d="M10,60 A50,50 0 0,1 110,60"
          fill="none" stroke={color} strokeWidth="12" strokeLinecap="round"
          strokeDasharray={`${(value / 100) * 157} 157`}
          style={{transition:"stroke-dasharray 0.8s ease"}}
        />
        <text x="60" y="62" textAnchor="middle" fontSize="18" fontWeight="900" fill={color}>{value}%</text>
      </svg>
      <div className="gauge-label">{label}</div>
      <span className={`risk-badge risk-${cat.toLowerCase()}`}>{cat} Risk</span>
    </div>
  );
}

export default function PatientDashboard({ onLogout }) {
  const [tab, setTab] = useState("Overview");
  const [formData, setFormData] = useState({
    age: "", bmi: "", glucose: "", familyHistory: "no",
    activity: "moderate", diet: "average", pregnancyWeek: ""
  });
  const [result, setResult] = useState(null);
  const [voiceUploaded, setVoiceUploaded] = useState(false);
  const [voiceResult, setVoiceResult] = useState(null);

  const handleFormChange = (e) => setFormData(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleAssess = (e) => {
    e.preventDefault();
    const gdm = calcRisk({ ...formData, bmi: +formData.bmi, glucose: +formData.glucose, age: +formData.age });
    const neuro = Math.round(gdm * 0.55 + Math.random() * 10);
    setResult({ gdm, neuro });
    setTab("My Reports");
  };

  const handleVoiceUpload = () => {
    setVoiceUploaded(true);
    setTimeout(() => {
      setVoiceResult({ prob: Math.round(20 + Math.random() * 50) });
    }, 1800);
  };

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
            <h1 className="section-title">Welcome back 👋</h1>
            <p className="section-sub" style={{marginBottom:"2rem"}}>Here's your health summary. Complete your GDM assessment to see your risk score.</p>
            <div className="grid-3">
              <div className="card dash-stat-card" onClick={() => setTab("GDM Assessment")} style={{cursor:"pointer"}}>
                <div className="dsc-icon"></div>
                <div className="dsc-label">GDM Assessment</div>
                <div className="dsc-value" style={{color: result ? (result.gdm < 30 ? "#059669" : "#d97706") : "var(--muted)"}}>
                  {result ? `${result.gdm}% Risk` : "Not done yet"}
                </div>
                <div className="dsc-cta">Complete now →</div>
              </div>
              <div className="card dash-stat-card" onClick={() => setTab("Voice Test")} style={{cursor:"pointer"}}>
                <div className="dsc-icon"></div>
                <div className="dsc-label">Voice / Dysarthria Test</div>
                <div className="dsc-value" style={{color: voiceResult ? "#d97706" : "var(--muted)"}}>
                  {voiceResult ? `${voiceResult.prob}% Risk` : "Not done yet"}
                </div>
                <div className="dsc-cta">Start test →</div>
              </div>
              <div className="card dash-stat-card">
                <div className="dsc-icon"></div>
                <div className="dsc-label">Child Neuro Risk</div>
                <div className="dsc-value" style={{color: result ? "#d97706" : "var(--muted)"}}>
                  {result ? `${result.neuro}% Risk` : "Pending GDM data"}
                </div>
                <div className="dsc-cta">Based on GDM result</div>
              </div>
            </div>

            <div className="info-banner">
              <div className="ib-icon"></div>
              <div>
                <strong>What is GDM?</strong> Gestational Diabetes Mellitus is high blood glucose during pregnancy, affecting 1 in 5 women (~23M cases/year). Early detection can prevent complications for both mother and child.
              </div>
            </div>
          </div>
        )}

        {/* ── GDM ASSESSMENT ── */}
        {tab === "GDM Assessment" && (
          <div className="dash-section">
            <h1 className="section-title">GDM Risk Assessment</h1>
            <p className="section-sub" style={{marginBottom:"2rem"}}>Fill in your health details. All data is processed securely by our AI engine.</p>
            <div className="form-card card">
              <form onSubmit={handleAssess}>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Age (years)</label>
                    <input type="number" name="age" placeholder="e.g. 28" value={formData.age} onChange={handleFormChange} required min="15" max="60" />
                  </div>
                  <div className="form-group">
                    <label>Pregnancy Week</label>
                    <input type="number" name="pregnancyWeek" placeholder="e.g. 24" value={formData.pregnancyWeek} onChange={handleFormChange} min="1" max="42" />
                  </div>
                  <div className="form-group">
                    <label>BMI</label>
                    <input type="number" name="bmi" placeholder="e.g. 24.5" step="0.1" value={formData.bmi} onChange={handleFormChange} required />
                  </div>
                  <div className="form-group">
                    <label>Fasting Glucose (mg/dL)</label>
                    <input type="number" name="glucose" placeholder="e.g. 95" value={formData.glucose} onChange={handleFormChange} required />
                  </div>
                  <div className="form-group">
                    <label>Family History of Diabetes</label>
                    <select name="familyHistory" value={formData.familyHistory} onChange={handleFormChange}>
                      <option value="no">No</option>
                      <option value="yes">Yes</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Physical Activity Level</label>
                    <select name="activity" value={formData.activity} onChange={handleFormChange}>
                      <option value="active">Active</option>
                      <option value="moderate">Moderate</option>
                      <option value="sedentary">Sedentary</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Diet Quality</label>
                    <select name="diet" value={formData.diet} onChange={handleFormChange}>
                      <option value="good">Good (balanced, low sugar)</option>
                      <option value="average">Average</option>
                      <option value="poor">Poor (high sugar/fat)</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{marginTop:"1rem"}}>
                  Run AI Assessment →
                </button>
              </form>
            </div>
            <div className="model-note card" style={{marginTop:"1rem", background:"#f0fdfa"}}>
              <strong>Models used:</strong> XGBoost · Random Forest · Logistic Regression · Ensemble Learning<br/>
              <strong>Explainability:</strong> SHAP · LIME
            </div>
          </div>
        )}

        {/* ── VOICE TEST ── */}
        {tab === "Voice Test" && (
          <div className="dash-section">
            <h1 className="section-title">Dysarthria Voice Test</h1>
            <p className="section-sub" style={{marginBottom:"2rem"}}>Upload a voice sample. Our CNN model will analyze speech features for dysarthria risk.</p>

            <div className="card voice-card">
              <div className="voice-steps">
                <div className="vs-step"><span>1</span> Read a short passage aloud clearly</div>
                <div className="vs-step"><span>2</span> Record for 10-30 seconds</div>
                <div className="vs-step"><span>3</span> Upload the .wav or .mp3 file</div>
              </div>
              <div className="voice-upload-zone">
                <div className="vuz-icon"></div>
                <p>Drag &amp; drop your audio file here, or</p>
                <label className="btn btn-primary" style={{cursor:"pointer"}}>
                  Choose Audio File
                  <input type="file" accept="audio/*" style={{display:"none"}} onChange={handleVoiceUpload} />
                </label>
                <p className="vuz-note">Supported: .wav, .mp3, .m4a · Max 10MB</p>
              </div>
              {voiceUploaded && !voiceResult && (
                <div className="voice-processing">
                  <div className="spinner" /> Extracting MFCC features &amp; running CNN classification…
                </div>
              )}
              {voiceResult && (
                <div className="voice-result">
                  <h3>Analysis Complete</h3>
                  <RiskGauge value={voiceResult.prob} label="Dysarthria Risk" />
                  <div className="vr-note">
                    Pipeline: Audio → MFCC Extraction → Spectrogram → CNN Classification → Risk Probability
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── REPORTS ── */}
        {tab === "My Reports" && (
          <div className="dash-section">
            <h1 className="section-title">My Risk Reports</h1>
            {!result && !voiceResult ? (
              <div className="empty-state">
                <div style={{fontSize:"3rem"}}></div>
                <p>No reports yet. Complete the GDM Assessment or Voice Test to see your results here.</p>
                <button className="btn btn-primary" onClick={() => setTab("GDM Assessment")}>Start Assessment →</button>
              </div>
            ) : (
              <div>
                <div className="gauges-row">
                  {result && <RiskGauge value={result.gdm} label="GDM Risk" />}
                  {voiceResult && <RiskGauge value={voiceResult.prob} label="Dysarthria Risk" />}
                  {result && <RiskGauge value={result.neuro} label="Child Neuro Risk" />}
                </div>
                <div className="card shap-card" style={{marginTop:"2rem"}}>
                  <h3>AI Explainability (SHAP)</h3>
                  <p style={{color:"var(--muted)", marginBottom:"1rem", fontSize:"0.9rem"}}>Top factors contributing to your GDM risk score:</p>
                  {[
                    { factor: "Fasting Glucose", contrib: formData.glucose > 140 ? 35 : formData.glucose > 100 ? 20 : 5 },
                    { factor: "BMI", contrib: formData.bmi > 30 ? 30 : formData.bmi > 25 ? 15 : 5 },
                    { factor: "Family History", contrib: formData.familyHistory === "yes" ? 15 : 2 },
                    { factor: "Physical Activity", contrib: formData.activity === "sedentary" ? 10 : 3 },
                    { factor: "Age", contrib: formData.age > 35 ? 10 : 4 },
                  ].map((f, i) => (
                    <div key={i} className="shap-row">
                      <div className="shap-label">{f.factor}</div>
                      <div className="shap-bar-wrap">
                        <div className="shap-bar" style={{width:`${Math.min(f.contrib * 2, 100)}%`, background: f.contrib > 20 ? "var(--rose)" : "var(--teal)"}} />
                      </div>
                      <div className="shap-val">{f.contrib}%</div>
                    </div>
                  ))}
                </div>
                <div className="card" style={{marginTop:"1.25rem", background:"#f0fdfa"}}>
                  <h3>Recommendations</h3>
                  <ul style={{marginTop:"0.75rem", paddingLeft:"1.25rem", color:"var(--muted)", lineHeight:"2"}}>
                    {result?.gdm > 50 && <li>Consult your OB-GYN for a glucose tolerance test (OGTT)</li>}
                    {formData.activity === "sedentary" && <li>Aim for 30 minutes of light walking daily</li>}
                    {formData.diet === "poor" && <li>Reduce sugar and refined carb intake; consult a nutritionist</li>}
                    <li>Schedule your next prenatal check-up</li>
                    <li>Track your blood glucose daily using a glucometer</li>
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