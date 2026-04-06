import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { voteKey } from "./Login";
import "./vote.css";

const CANDIDATES = [
  { id: 1, name: "Emmanuel Ambundo",  year: "4th Year", admission: "LAW2021006", manifesto: "I will fight for a well-stocked law library, moot court funding, and stronger representation of law students in university governance.", initials: "GA", color: "#c8913a" },
  { id: 2, name: "Henry Mwangi",  year: "3rd Year", admission: "LAW2022011", manifesto: "My priority is reducing the cost of legal aid clinics, creating a student-run case review panel, and negotiating attachments with top law firms.", initials: "HM", color: "#3a8fc8" },
  { id: 3, name: "Irene Chebet",  year: "2nd Year", admission: "LAW2023002", manifesto: "I want to establish a legal awareness week on campus, improve mentorship from senior advocates, and digitise our case study resources.", initials: "IC", color: "#c83a6e" },
];

export default function VoteLaw() {
  const student    = JSON.parse(sessionStorage.getItem("student") || "{}");
  const [selected, setSelected]   = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError]         = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!selected) { setError("Please select a candidate before submitting."); return; }
    setError("");

    localStorage.setItem(voteKey(student.admission), "true");
    sessionStorage.removeItem("student"); 

    setSubmitted(true);
  };

  if (submitted) {
    const winner = CANDIDATES.find((c) => c.id === selected);
    return (
      <div className="vote-page">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h2 className="success-title">Vote Cast!</h2>
          <p className="success-msg">
            You voted for <strong>{winner.name}</strong> as School of Congress
            representative for the Faculty of Law.
          </p>
          <p className="success-note">You cannot vote again. Thank you for participating.</p>
          <button className="btn-back" onClick={() => navigate("/")}>Back to Login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="vote-page">
      <div className="vote-header">
        <div className="vote-header-inner">
          <div className="faculty-tag law">Faculty of Law</div>
          <h1 className="vote-title">School of Congress Election</h1>
          <p className="vote-sub">
            Logged in as <strong>{student.name || student.admission}</strong> · Select one candidate
          </p>
        </div>
      </div>

      <div className="candidates-grid">
        {CANDIDATES.map((c, i) => (
          <div
            key={c.id}
            className={`candidate-card${selected === c.id ? " selected" : ""}`}
            style={{ animationDelay: `${i * 0.1}s` }}
            onClick={() => setSelected(c.id)}
          >
            <div className="candidate-radio">
              <div className={`radio-ring${selected === c.id ? " checked" : ""}`}>
                {selected === c.id && <div className="radio-dot" />}
              </div>
            </div>
            <div className="candidate-avatar" style={{ background: c.color }}>
              {c.initials}
            </div>
            <div className="candidate-info">
              <div className="candidate-name">{c.name}</div>
              <div className="candidate-meta">{c.year} · {c.admission}</div>
              <p className="candidate-manifesto">{c.manifesto}</p>
            </div>
          </div>
        ))}
      </div>

      {error && <p className="vote-error">{error}</p>}

      <div className="vote-actions">
        <button className="btn-submit" onClick={handleSubmit} disabled={!selected}>
          {selected
            ? `Vote for ${CANDIDATES.find((c) => c.id === selected)?.name}`
            : "Select a candidate"}
        </button>
      </div>
    </div>
  );
}