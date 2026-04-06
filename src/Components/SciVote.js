import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { voteKey } from "./Login";
import "./vote.css";

const CANDIDATES = [
  { id: 1, name: "Eliud Omariba",  year: "2nd Year", admission: "COM2023007", manifesto: "I will advocate for better research grants, modern lab consumables, and a science journal that showcases student work to the wider community.", initials: "DK", color: "#a04ff7" },
  { id: 2, name: "Esther Njeri",  year: "3rd Year", admission: "ACS2022003", manifesto: "My agenda: extend library hours, create peer-tutoring circles for tough units, and negotiate internship pipelines with research institutions.", initials: "EN", color: "#f74f7a" },
  { id: 3, name: "Frank Otieno",  year: "4th Year", admission: "BIT2021018", manifesto: "I want to bridge science and technology by forming a cross-faculty innovation team, and ensure fieldwork trips are properly funded and safe.", initials: "FO", color: "#4fd4f7" },
];

export default function VoteSci() {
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
            representative for the Faculty of Science.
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
          <div className="faculty-tag sci">Faculty of Science</div>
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