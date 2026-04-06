import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { voteKey } from "./Login";
import "./vote.css";

const CANDIDATES = [
  { id: 1, name: "Eliud Omariba", year: "3rd Year", admission: "ENG2021001", manifesto: "I will push for better lab equipment, stronger industry partnerships, and flexible exam timetables for engineering students.", initials: "AW", color: "#4f8ef7" },
  { id: 2, name: "Brian Omondi",  year: "4th Year", admission: "ENG2020014", manifesto: "My focus is on mentorship programs, project funding for final year students, and fixing the Wi-Fi blackspots in the engineering block.", initials: "BO", color: "#f7914f" },
  { id: 3, name: "Carol Mutua",   year: "3rd Year", admission: "ENG2021022", manifesto: "I want to establish a student-run innovation hub, improve welfare services, and ensure every student has access to licensed software tools.", initials: "CM", color: "#4fc97f" },
];

export default function VoteEng() {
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
            representative for the Faculty of Engineering.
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
          <div className="faculty-tag eng">Faculty of Engineering</div>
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