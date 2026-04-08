import React, { useState } from "react";
import VoterVerification from "./pages/VoterVerification";
import FingerprintAuth from "./pages/FingerprintAuth";
import VotingPage from "./pages/VotingPage";
import Confirmation from "./pages/Confirmation";
import "./styles/global.css";

const STEPS = ["verify", "fingerprint", "vote", "confirm"];
const STEP_LABELS = ["Verify ID", "Authenticate", "Cast Vote", "Done"];

export default function App() {
  const [step, setStep] = useState("verify");
  const [voterData, setVoterData] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const stepIndex = STEPS.indexOf(step);

  const goBack = () => {
    const currentIndex = STEPS.indexOf(step);
    if (currentIndex > 0) {
      setStep(STEPS[currentIndex - 1]);
    }
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
              <polygon points="15,2 27,8.5 27,21.5 15,28 3,21.5 3,8.5" fill="none" stroke="#1a5cff" strokeWidth="1.8"/>
              <polygon points="15,8 22,12 22,20 15,24 8,20 8,12" fill="#1a5cff" opacity="0.1"/>
              <circle cx="15" cy="15" r="3.5" fill="#1a5cff"/>
            </svg>
            <div className="logo-text">
              <span className="logo-name">SecureVote</span>
              <span className="logo-sub">Election Commission of India</span>
            </div>
          </div>

          <nav className="step-nav">
            {STEP_LABELS.map((label, i) => (
              <React.Fragment key={i}>
                <div className={`step-item ${i === stepIndex ? "active" : i < stepIndex ? "done" : "pending"}`}>
                  <div className="step-bubble">
                    {i < stepIndex ? (
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                        <polyline points="1.5,5.5 4.5,8.5 9.5,2.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : <span>{i + 1}</span>}
                  </div>
                  <span className="step-label">{label}</span>
                </div>
                {i < 3 && <div className={`step-connector ${i < stepIndex ? "filled" : ""}`} />}
              </React.Fragment>
            ))}
          </nav>
        </div>
      </header>

      <main className="app-main">
        {step === "verify"      && <VoterVerification onVerified={d => { setVoterData(d); setStep("fingerprint"); }} />}
        {step === "fingerprint" && <FingerprintAuth voter={voterData} onAuthenticated={() => setStep("vote")} goBack={goBack} />}
        {step === "vote"        && <VotingPage voter={voterData} onVoted={c => { setSelectedCandidate(c); setStep("confirm"); }} goBack={goBack} />}
        {step === "confirm"     && <Confirmation voter={voterData} candidate={selectedCandidate} goBack={goBack} />}
      </main>

      <footer className="app-footer">
        <span>© 2025 Election Commission of India · Secure Digital Voting System</span>
      </footer>
    </div>
  );
}
