import React, { useState } from "react";
import { checkVoter } from "../data/voters";

const DEMO_IDS = [
  { id: "TN2024001", name: "Arjun Ramasamy" },
  { id: "TN2024002", name: "Meenakshi Sundaram" },
  { id: "TN2024003", name: "Karthikeyan Pillai", note: "Already voted" },
  { id: "TN2024004", name: "Priya Venkatesh" },
];

export default function VoterVerification({ onVerified }) {
  const [voterId, setVoterId] = useState("");
  const [result, setResult] = useState(null); // null | {valid, voter}
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = () => {
    const trimmed = voterId.trim().toUpperCase();
    if (!trimmed) { setError("Please enter your Voter ID."); return; }
    if (trimmed.length < 6) { setError("Voter ID must be at least 6 characters."); return; }

    setLoading(true);
    setError("");
    setResult(null);

    setTimeout(() => {
      const res = checkVoter(trimmed);
      setResult(res);
      setLoading(false);
      if (!res.valid) setError("Voter ID not found in the database.");
    }, 900);
  };

  const handleProceed = () => {
    if (result?.valid && !result.voter.voted) {
      onVerified(result.voter);
    }
  };

  const fillId = (id) => {
    setVoterId(id);
    setResult(null);
    setError("");
  };

  return (
    <div className="page-card">
      <div className="page-card-header">
        <div className="page-badge">
          <span>Step 1</span>
        </div>
        <h1 className="page-title">Voter ID Verification</h1>
        <p className="page-subtitle">Enter your Voter ID number to begin the voting process.</p>
      </div>

      <div className="page-card-body">
        <div className="verify-layout">
          {/* Left: Form */}
          <div className="verify-form">
            <div className="form-group">
              <label className="form-label">Voter ID Number</label>
              <div className="input-with-icon">
                <span className="input-icon">🪪</span>
                <input
                  className={`form-input${error ? " error" : ""}`}
                  type="text"
                  placeholder="e.g. TN2024001"
                  value={voterId}
                  onChange={e => {
                    setVoterId(e.target.value.toUpperCase());
                    setError("");
                    setResult(null);
                  }}
                  onKeyDown={e => e.key === "Enter" && handleVerify()}
                  maxLength={12}
                />
              </div>
              {error && (
                <div className="form-error">
                  <span>⚠</span> {error}
                </div>
              )}
              <div className="form-hint">Format: TN followed by 7 digits (e.g. TN2024001)</div>
            </div>

            <button
              className="btn btn-primary btn-full btn-lg"
              onClick={handleVerify}
              disabled={loading || !voterId.trim()}
            >
              {loading ? (
                <>
                  <span className="spinner" />
                  Verifying...
                </>
              ) : "Verify Voter ID →"}
            </button>

            {/* Result */}
            {result && result.valid && !result.voter.voted && (
              <div className="verified-result" style={{marginTop: 20}}>
                <div className="verified-badge">✓</div>
                <div>
                  <div className="verified-name">{result.voter.name}</div>
                  <div className="verified-detail">
                    {result.voter.constituency} · {result.voter.district} · Age {result.voter.age}
                  </div>
                </div>
              </div>
            )}

            {result && result.voter?.voted && (
              <div className="already-voted-notice" style={{marginTop: 20}}>
                <span style={{fontSize: 20}}>⚠️</span>
                <div>
                  <div style={{fontWeight: 600}}>Vote Already Recorded</div>
                  <div style={{fontSize: 12, marginTop: 3}}>
                    This Voter ID has already been used to cast a vote in this election.
                  </div>
                </div>
              </div>
            )}

            {result && result.valid && !result.voter.voted && (
              <button
                className="btn btn-primary btn-full"
                style={{ marginTop: 16 }}
                onClick={handleProceed}
              >
                Proceed to Authentication →
              </button>
            )}
          </div>

          {/* Right: Demo IDs */}
          <div>
            <div className="demo-ids">
              <div className="demo-title">Demo Voter IDs (click to fill)</div>
              <div className="demo-chip-list">
                {DEMO_IDS.map(d => (
                  <button key={d.id} className="demo-chip" onClick={() => fillId(d.id)}>
                    <div>
                      <div className="demo-chip-id">{d.id}</div>
                      <div className="demo-chip-name">{d.name}{d.note ? ` · ${d.note}` : ""}</div>
                    </div>
                    <span className="demo-chip-use">Use →</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="alert alert-info" style={{marginTop: 16}}>
              <span className="alert-icon">ℹ</span>
              <div>
                PIN for all demo IDs: <strong>1234, 5678, 0000, 9999</strong> respectively.
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .spinner {
          display: inline-block;
          width: 14px; height: 14px;
          border: 2px solid rgba(255,255,255,.4);
          border-top-color: white;
          border-radius: 50%;
          animation: spin .7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
