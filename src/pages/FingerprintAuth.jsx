import React, { useState, useEffect } from "react";
import { verifyPin } from "../data/voters";

const MAX_ATTEMPTS = 3;

export default function FingerprintAuth({ voter, onAuthenticated, goBack }) {
  const [pin, setPin] = useState("");
  const [scanState, setScanState] = useState("idle"); // idle | scanning | success | fail
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const statusText = {
    idle:     "Enter your 4-digit security PIN",
    scanning: "Authenticating…",
    success:  "Identity confirmed ✓",
    fail:     "Authentication failed. Try again.",
  }[scanState];

  const handleDigit = (d) => {
    if (locked || pin.length >= 4 || scanState === "scanning") return;
    const next = pin + d;
    setPin(next);
    setErrorMsg("");
    if (next.length === 4) {
      authenticate(next);
    }
  };

  const handleClear = () => {
    if (scanState === "scanning" || scanState === "success") return;
    setPin("");
    setScanState("idle");
    setErrorMsg("");
  };

  const authenticate = (enteredPin) => {
    setScanState("scanning");
    setTimeout(() => {
      const ok = verifyPin(voter.id, enteredPin);
      if (ok) {
        setScanState("success");
        setTimeout(() => onAuthenticated(), 1000);
      } else {
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);
        setScanState("fail");
        setPin("");
        if (newAttempts >= MAX_ATTEMPTS) {
          setLocked(true);
          setErrorMsg("Too many failed attempts. This session is locked.");
        } else {
          setErrorMsg(`Incorrect PIN. ${MAX_ATTEMPTS - newAttempts} attempt(s) remaining.`);
          setTimeout(() => setScanState("idle"), 1200);
        }
      }
    }, 1400);
  };

  return (
    <div className="page-card">
      <div className="page-card-header">
        <div className="page-badge">Step 2</div>
        <h1 className="page-title">Identity Authentication</h1>
        <p className="page-subtitle">Verify your identity using your secure PIN to proceed.</p>
      </div>

      <div className="page-card-body">
        {goBack && (
          <button className="btn btn-outline" onClick={goBack} style={{ marginBottom: 20 }}>
            ← Previous
          </button>
        )}
        {voter && (
          <div className="voter-strip">
            <div className="voter-avatar">👤</div>
            <div>
              <div className="voter-name">{voter.name}</div>
              <div className="voter-meta">{voter.constituency} · {voter.district}</div>
            </div>
            <div className="voter-id-tag">{voter.id}</div>
          </div>
        )}

        <div className="fp-layout">
          {/* Scanner visual */}
          <div className="fp-scanner-wrap">
            <div className={`fp-scanner ${scanState}`}>
              <div className="fp-scan-line" />
              <span className="fp-icon">
                {scanState === "success" ? "✅" : scanState === "fail" ? "❌" : "☝️"}
              </span>
            </div>
            <div className={`fp-status-text ${scanState}`}>{statusText}</div>
          </div>

          {/* PIN input side */}
          <div className="fp-form-side">
            <div className="form-label" style={{marginBottom: 14}}>Security PIN</div>

            {/* PIN dots */}
            <div className="pin-display">
              {[0,1,2,3].map(i => (
                <div key={i} className={`pin-dot ${i < pin.length ? (scanState === "fail" ? "error-dot" : "filled") : ""}`} />
              ))}
            </div>

            {/* Keypad */}
            <div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, maxWidth:220, marginBottom:16}}>
              {[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((d,i) => (
                <button
                  key={i}
                  style={{
                    padding: "14px 8px",
                    background: d === "" ? "transparent" : "var(--bg-card)",
                    border: d === "" ? "none" : "1.5px solid var(--border)",
                    borderRadius: "var(--radius)",
                    fontSize: 16,
                    fontFamily: "var(--font-mono)",
                    fontWeight: 500,
                    cursor: d === "" ? "default" : "pointer",
                    color: "var(--text-1)",
                    transition: "all .15s",
                    boxShadow: d === "" ? "none" : "var(--shadow-sm)",
                  }}
                  onClick={() => {
                    if (d === "⌫") handleClear();
                    else if (d !== "") handleDigit(String(d));
                  }}
                  disabled={locked || scanState === "scanning" || scanState === "success"}
                  onMouseOver={e => { if(d !== "") e.currentTarget.style.borderColor = "var(--accent)"; }}
                  onMouseOut={e => { if(d !== "") e.currentTarget.style.borderColor = "var(--border)"; }}
                >
                  {d}
                </button>
              ))}
            </div>

            {errorMsg && (
              <div className="alert alert-error" style={{marginBottom:0}}>
                <span className="alert-icon">⚠</span>
                <span>{errorMsg}</span>
              </div>
            )}

            {!locked && attempts > 0 && !errorMsg && (
              <div className="attempts-left">
                <span>⚠️</span>
                {MAX_ATTEMPTS - attempts} attempt(s) remaining
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
