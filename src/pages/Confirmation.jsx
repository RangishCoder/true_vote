import React, { useEffect, useState } from "react";

const CONF_COLORS = ["#1a5cff","#16a34a","#d97706","#dc2626","#9333ea","#0891b2"];

export default function Confirmation({ voter, candidate, goBack }) {
  const [receiptId] = useState("REC" + Date.now().toString().slice(-8));
  const [timestamp] = useState(new Date().toLocaleString("en-IN", {
    dateStyle: "medium", timeStyle: "short"
  }));

  return (
    <div className="page-card confirm-page">
      <div className="page-card-header">
        <div className="page-badge">Step 4</div>
        <h1 className="page-title">Vote Confirmed</h1>
        <p className="page-subtitle">Your vote has been securely recorded.</p>
      </div>

      <div className="page-card-body">
        {goBack && (
          <button className="btn btn-outline" onClick={goBack} style={{ marginBottom: 20 }}>
            ← Previous
          </button>
        )}
        {/* Confetti dots */}
        <div className="confetti-bar">
          {CONF_COLORS.map((c, i) => (
            <div key={i} className="conf-dot" style={{ background: c, animationDelay: `${i * 0.07}s` }} />
          ))}
        </div>

        {/* Success ring */}
        <div className="success-ring-wrap">
          <div className="success-ring">
            <span className="success-check">✅</span>
          </div>
        </div>

        <h2 className="confirm-headline">Vote Successfully Cast</h2>
        <p className="confirm-sub">
          Thank you for participating in the democratic process, {voter?.name?.split(" ")[0]}.
        </p>

        {/* Vote receipt */}
        <div className="vote-receipt">
          <div className="receipt-header">
            <span className="receipt-title">Vote Receipt</span>
            <span className="receipt-stamp">{receiptId}</span>
          </div>

          <div className="receipt-row">
            <span className="receipt-key">Voter Name</span>
            <span className="receipt-val" style={{fontFamily:"var(--font-sans)"}}>{voter?.name}</span>
          </div>
          <div className="receipt-row">
            <span className="receipt-key">Voter ID</span>
            <span className="receipt-val">{voter?.id}</span>
          </div>
          <div className="receipt-row">
            <span className="receipt-key">Constituency</span>
            <span className="receipt-val" style={{fontFamily:"var(--font-sans)", fontSize:13}}>{voter?.constituency}</span>
          </div>
          <div className="receipt-row">
            <span className="receipt-key">Voted For</span>
            <span className="receipt-val voted-for">
              <div className="receipt-party-dot" style={{ background: candidate?.color || "#aaa" }} />
              {candidate?.party || "NOTA"} — {candidate?.name}
            </span>
          </div>
          <div className="receipt-row">
            <span className="receipt-key">Timestamp</span>
            <span className="receipt-val">{timestamp}</span>
          </div>
          <div className="receipt-row">
            <span className="receipt-key">Status</span>
            <span className="receipt-val green">✓ Recorded</span>
          </div>
        </div>

        <div className="alert alert-success">
          <span className="alert-icon">🔒</span>
          <div>
            Your vote is <strong>encrypted and anonymous</strong>. This receipt is for your personal record only and does not reveal your choice to anyone.
          </div>
        </div>

        <button
          className="btn btn-outline print-btn"
          onClick={() => window.print()}
        >
          🖨️ Print Receipt
        </button>
      </div>
    </div>
  );
}
