import React, { useState } from "react";
import { CANDIDATES } from "../data/candidates";
import { markVoted } from "../data/voters";

export default function VotingPage({ voter, onVoted, goBack }) {
  const [selected, setSelected] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const selectedCandidate = CANDIDATES.find(c => c.id === selected);

  const handleSubmit = () => {
    if (!selected) return;
    setSubmitting(true);
    setTimeout(() => {
      markVoted(voter.id);
      onVoted(selectedCandidate || { party: "NOTA", name: "None of the Above", symbol: "🚫", color: "#d97706", symbolBg: "#fff7ed" });
    }, 1000);
  };

  return (
    <div className="page-card">
      <div className="page-card-header">
        <div className="page-badge">Step 3</div>
        <h1 className="page-title">Cast Your Vote</h1>
        <p className="page-subtitle">Select one candidate. Your vote is confidential and cannot be changed.</p>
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

        <div className="alert alert-info" style={{marginBottom: 24}}>
          <span className="alert-icon">ℹ</span>
          <span>Select a candidate below, then confirm your choice. Once submitted, your vote <strong>cannot</strong> be changed.</span>
        </div>

        {/* Candidate grid */}
        <div className="candidates-grid">
          {CANDIDATES.map(c => (
            <button
              key={c.id}
              className={`candidate-card${selected === c.id ? " selected" : ""}`}
              style={{ "--party-color": c.color }}
              onClick={() => { setSelected(c.id); setConfirming(false); }}
            >
              <div className="candidate-check">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <polyline points="1.5,5.5 4.5,8.5 9.5,2.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>

              <div className="party-symbol" style={{ background: c.symbolBg }}>
                {c.symbol}
              </div>

              <div>
                <div className="candidate-name">{c.name}</div>
                <div className="candidate-party" style={{ color: c.color, marginTop: 4 }}>
                  {c.party}
                </div>
                <div className="candidate-number" style={{marginTop: 4}}>No. {c.number}</div>
              </div>
            </button>
          ))}
        </div>

        {/* NOTA */}
        <button
          className={`nota-card${selected === -1 ? " selected" : ""}`}
          onClick={() => { setSelected(-1); setConfirming(false); }}
        >
          <div className="nota-icon">🚫</div>
          <div>
            <div className="nota-text-name">NOTA — None of the Above</div>
            <div className="nota-text-desc">Exercise your right to reject all candidates</div>
          </div>
          {selected === -1 && (
            <div style={{marginLeft:"auto", color:"var(--amber)", fontWeight:600, fontSize:13}}>Selected ✓</div>
          )}
        </button>

        {/* Confirm bar */}
        {selected && (
          <div className="confirm-bar" style={{animation: "slideUp .2s ease both"}}>
            <div className="confirm-bar-info">
              {selected === -1
                ? <span>You selected <strong>NOTA</strong></span>
                : <span>You selected <strong>{selectedCandidate?.name}</strong> — {selectedCandidate?.partyFull}</span>
              }
            </div>
            <div style={{display:"flex", gap:10}}>
              <button className="btn btn-outline" onClick={() => setSelected(null)}>
                Change
              </button>
              <button
                className="btn btn-primary"
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <span style={{
                      display:"inline-block", width:13, height:13,
                      border:"2px solid rgba(255,255,255,.4)", borderTopColor:"white",
                      borderRadius:"50%", animation:"spin .7s linear infinite"
                    }} />
                    Submitting…
                  </>
                ) : "Submit Vote →"}
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
