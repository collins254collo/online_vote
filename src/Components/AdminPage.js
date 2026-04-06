import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

const INITIAL_STUDENTS = [
  { admission: "ENG2021001", name: "Alice Wanjiku",  faculty: "Engineering", voted: false },
  { admission: "ENG2021002", name: "Brian Omondi",   faculty: "Engineering", voted: false },
  { admission: "SCI2023003", name: "Esther Njeri",   faculty: "Science",     voted: false },
  { admission: "LAW2021008", name: "Felix Otieno",   faculty: "Law",         voted: false },
];

const INITIAL_CANDIDATES = {
  Engineering: [
    { id: 1, name: "Alice Wanjiku", year: "3rd Year", admission: "ENG2021001", manifesto: "Better lab equipment and industry partnerships.", initials: "AW", color: "#4f8ef7", votes: 4 },
    { id: 2, name: "Brian Omondi",  year: "4th Year", admission: "ENG2020014", manifesto: "Mentorship programs and Wi-Fi fixes.", initials: "BO", color: "#f7914f", votes: 6 },
    { id: 3, name: "Carol Mutua",   year: "3rd Year", admission: "ENG2021022", manifesto: "Innovation hub and licensed software access.", initials: "CM", color: "#4fc97f", votes: 2 },
  ],
  
  Science: [
    { id: 4, name: "David Kimani",  year: "2nd Year", admission: "SCI2023007", manifesto: "Research grants and a student science journal.", initials: "DK", color: "#a04ff7", votes: 5 },
    { id: 5, name: "Esther Njeri",  year: "3rd Year", admission: "SCI2022003", manifesto: "Library hours and peer-tutoring circles.", initials: "EN", color: "#f74f7a", votes: 3 },
    { id: 6, name: "Frank Otieno",  year: "4th Year", admission: "SCI2021018", manifesto: "Cross-faculty innovation and funded fieldwork.", initials: "FO", color: "#4fd4f7", votes: 7 },
  ],
  Law: [
    { id: 7, name: "Grace Akinyi",  year: "4th Year", admission: "LAW2021006", manifesto: "Law library and moot court funding.", initials: "GA", color: "#c8913a", votes: 8 },
    { id: 8, name: "Henry Mwangi",  year: "3rd Year", admission: "LAW2022011", manifesto: "Legal aid clinics and firm attachments.", initials: "HM", color: "#3a8fc8", votes: 2 },
    { id: 9, name: "Irene Chebet",  year: "2nd Year", admission: "LAW2023002", manifesto: "Legal awareness week and digital resources.", initials: "IC", color: "#c83a6e", votes: 5 },
  ],
};

const FACULTIES = ["Engineering", "Science", "Law"];
// const TABS = ["overview", "candidates", "voters", "results", "settings"];

function voteKey(admission) { return `voted_${admission.toUpperCase()}`; }

export default function AdminPage() {
  const navigate = useNavigate();
  const [tab, setTab]               = useState("overview");
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  const [students, setStudents]     = useState(
    INITIAL_STUDENTS.map(s => ({ ...s, voted: localStorage.getItem(voteKey(s.admission)) === "true" }))
  );
  const [electionOpen, setElectionOpen] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);
  const [toast, setToast]           = useState("");

  // Add candidate form
  const [form, setForm] = useState({ name: "", year: "1st Year", admission: "", manifesto: "", faculty: "Engineering", color: "#4f8ef7" });
  const [formError, setFormError]   = useState("");

  // Remove confirm
  const [removeTarget, setRemoveTarget] = useState(null);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  //  Stats 
  const totalStudents  = students.length;
  const totalVoted     = students.filter(s => s.voted).length;
  const turnout        = totalStudents ? Math.round((totalVoted / totalStudents) * 100) : 0;
  const totalCandidates = Object.values(candidates).flat().length;

  //  Add candidate 
  const handleAdd = () => {
    if (!form.name.trim() || !form.admission.trim() || !form.manifesto.trim()) {
      setFormError("Name, admission number and manifesto are required."); return;
    }
    const initials = form.name.trim().split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
    const newC = { id: Date.now(), name: form.name.trim(), year: form.year, admission: form.admission.trim(), manifesto: form.manifesto.trim(), initials, color: form.color, votes: 0 };
    setCandidates(prev => ({ ...prev, [form.faculty]: [...prev[form.faculty], newC] }));
    setForm({ name: "", year: "1st Year", admission: "", manifesto: "", faculty: "Engineering", color: "#4f8ef7" });
    setFormError("");
    showToast(`${newC.name} added to ${form.faculty}.`);
  };

  //  Remove candidate
  const handleRemove = (faculty, id) => {
    setCandidates(prev => ({ ...prev, [faculty]: prev[faculty].filter(c => c.id !== id) }));
    setRemoveTarget(null);
    showToast("Candidate removed.");
  };

  //  Reset all votes 
  const handleReset = () => {
    setCandidates(prev => {
      const fresh = {};
      Object.keys(prev).forEach(f => { fresh[f] = prev[f].map(c => ({ ...c, votes: 0 })); });
      return fresh;
    });
    students.forEach(s => localStorage.removeItem(voteKey(s.admission)));
    setStudents(prev => prev.map(s => ({ ...s, voted: false })));
    setConfirmReset(false);
    showToast("All votes have been reset.");
  };

  //  Reset single voter 
  const resetVoter = (admission) => {
    localStorage.removeItem(voteKey(admission));
    setStudents(prev => prev.map(s => s.admission === admission ? { ...s, voted: false } : s));
    showToast(`${admission} can now vote again.`);
  };

  const allCandidates = Object.entries(candidates).flatMap(([f, cs]) => cs.map(c => ({ ...c, faculty: f })));
  const winner = (faculty) => {
    const cs = candidates[faculty];
    if (!cs.length) return null;
    return cs.reduce((a, b) => a.votes > b.votes ? a : b);
  };

  return (
    <div className="admin-page">
      {/* ── Sidebar ── */}
      <aside className="admin-sidebar">
        <div className="sidebar-logo">
          <div className="logo-mark">A</div>
          <span>Admin Panel</span>
        </div>
        <nav className="sidebar-nav">
          {[
            { id: "overview",   icon: "⊞", label: "Overview"   },
            { id: "candidates", icon: "👤", label: "Candidates" },
            { id: "voters",     icon: "✓",  label: "Voters"     },
            { id: "results",    icon: "▦",  label: "Results"    },
            { id: "settings",   icon: "⚙",  label: "Settings"   },
          ].map(t => (
            <button key={t.id} className={`nav-item${tab === t.id ? " active" : ""}`} onClick={() => setTab(t.id)}>
              <span className="nav-icon">{t.icon}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </nav>
        <button className="sidebar-logout" onClick={() => navigate("/")}>← Logout</button>
      </aside>

      {/* ── Main ── */}
      <main className="admin-main">

        {/* Toast */}
        {toast && <div className="toast">{toast}</div>}

        {/* Remove confirm modal */}
        {removeTarget && (
          <div className="modal-overlay">
            <div className="modal">
              <h3>Remove Candidate?</h3>
              <p>Are you sure you want to remove <strong>{removeTarget.name}</strong>? This cannot be undone.</p>
              <div className="modal-actions">
                <button className="btn-ghost" onClick={() => setRemoveTarget(null)}>Cancel</button>
                <button className="btn-danger" onClick={() => handleRemove(removeTarget.faculty, removeTarget.id)}>Remove</button>
              </div>
            </div>
          </div>
        )}

        {/* Reset confirm modal */}
        {confirmReset && (
          <div className="modal-overlay">
            <div className="modal">
              <h3>Reset All Votes?</h3>
              <p>This will erase every vote and allow all students to vote again. This action cannot be undone.</p>
              <div className="modal-actions">
                <button className="btn-ghost" onClick={() => setConfirmReset(false)}>Cancel</button>
                <button className="btn-danger" onClick={handleReset}>Yes, Reset Everything</button>
              </div>
            </div>
          </div>
        )}

        {/* ── OVERVIEW ── */}
        {tab === "overview" && (
          <section className="tab-content">
            <h2 className="tab-title">Overview</h2>
            <div className="stat-grid">
              <div className="stat-card">
                <div className="stat-value">{totalStudents}</div>
                <div className="stat-label">Registered voters</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{totalVoted}</div>
                <div className="stat-label">Votes cast</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{turnout}%</div>
                <div className="stat-label">Turnout</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{totalCandidates}</div>
                <div className="stat-label">Candidates</div>
              </div>
            </div>

            <div className="turnout-bar-wrap">
              <div className="turnout-bar-label">
                <span>Voter turnout</span><span>{turnout}%</span>
              </div>
              <div className="turnout-track">
                <div className="turnout-fill" style={{ width: `${turnout}%` }} />
              </div>
            </div>

            <div className="election-status-row">
              <span className="section-label">Election status</span>
              <label className="toggle-wrap">
                <input type="checkbox" checked={electionOpen} onChange={e => { setElectionOpen(e.target.checked); showToast(e.target.checked ? "Election opened." : "Election closed."); }} />
                <span className="toggle-track"><span className="toggle-thumb" /></span>
                <span className={`status-badge ${electionOpen ? "open" : "closed"}`}>{electionOpen ? "Open" : "Closed"}</span>
              </label>
            </div>

            <h3 className="section-title">Faculty leaders</h3>
            <div className="leaders-grid">
              {FACULTIES.map(f => {
                const w = winner(f);
                const total = candidates[f].reduce((s, c) => s + c.votes, 0);
                const pct = w && total ? Math.round((w.votes / total) * 100) : 0;
                return (
                  <div key={f} className="leader-card">
                    <div className="leader-faculty">{f}</div>
                    {w ? (
                      <>
                        <div className="leader-avatar" style={{ background: w.color }}>{w.initials}</div>
                        <div className="leader-name">{w.name}</div>
                        <div className="leader-votes">{w.votes} votes · {pct}%</div>
                      </>
                    ) : <div className="leader-empty">No candidates yet</div>}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ── CANDIDATES ── */}
        {tab === "candidates" && (
          <section className="tab-content">
            <h2 className="tab-title">Candidates</h2>

            {/* Add form */}
            <div className="form-card">
              <h3 className="form-title">Add new candidate</h3>
              <div className="form-grid">
                <div className="field">
                  <label>Full name</label>
                  <input placeholder="e.g. Jane Mwenda" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                </div>
                <div className="field">
                  <label>Admission number</label>
                  <input placeholder="e.g. ENG2022005" value={form.admission} onChange={e => setForm(p => ({ ...p, admission: e.target.value }))} />
                </div>
                <div className="field">
                  <label>Year of study</label>
                  <select value={form.year} onChange={e => setForm(p => ({ ...p, year: e.target.value }))}>
                    {["1st Year","2nd Year","3rd Year","4th Year"].map(y => <option key={y}>{y}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>Faculty</label>
                  <select value={form.faculty} onChange={e => setForm(p => ({ ...p, faculty: e.target.value }))}>
                    {FACULTIES.map(f => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div className="field full">
                  <label>Manifesto</label>
                  <textarea placeholder="Candidate's key agenda..." rows={3} value={form.manifesto} onChange={e => setForm(p => ({ ...p, manifesto: e.target.value }))} />
                </div>
                <div className="field">
                  <label>Avatar colour</label>
                  <div className="color-row">
                    {["#4f8ef7","#f7914f","#4fc97f","#a04ff7","#f74f7a","#c8913a","#3a8fc8"].map(col => (
                      <button key={col} className={`color-dot${form.color === col ? " active" : ""}`} style={{ background: col }} onClick={() => setForm(p => ({ ...p, color: col }))} />
                    ))}
                  </div>
                </div>
              </div>
              {formError && <p className="form-error">{formError}</p>}
              <button className="btn-primary" onClick={handleAdd}>Add Candidate</button>
            </div>

            {/* Candidate list */}
            {FACULTIES.map(f => (
              <div key={f} className="faculty-section">
                <h3 className="faculty-heading">{f} <span className="count-badge">{candidates[f].length}</span></h3>
                <div className="cand-list">
                  {candidates[f].length === 0 && <p className="empty-note">No candidates yet.</p>}
                  {candidates[f].map(c => (
                    <div key={c.id} className="cand-row">
                      <div className="cand-avatar-sm" style={{ background: c.color }}>{c.initials}</div>
                      <div className="cand-details">
                        <div className="cand-name">{c.name}</div>
                        <div className="cand-meta">{c.year} · {c.admission}</div>
                        <div className="cand-manifesto">{c.manifesto}</div>
                      </div>
                      <div className="cand-votes-badge">{c.votes} votes</div>
                      <button className="btn-remove" onClick={() => setRemoveTarget({ ...c, faculty: f })}>Remove</button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* ── VOTERS ── */}
        {tab === "voters" && (
          <section className="tab-content">
            <h2 className="tab-title">Voter Registry</h2>
            <div className="voters-table-wrap">
              <table className="voters-table">
                <thead>
                  <tr>
                    <th>Admission</th>
                    <th>Name</th>
                    <th>Faculty</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(s => (
                    <tr key={s.admission}>
                      <td className="mono">{s.admission}</td>
                      <td>{s.name}</td>
                      <td>{s.faculty}</td>
                      <td>
                        <span className={`pill ${s.voted ? "pill-voted" : "pill-pending"}`}>
                          {s.voted ? "Voted" : "Pending"}
                        </span>
                      </td>
                      <td>
                        {s.voted && (
                          <button className="btn-ghost-sm" onClick={() => resetVoter(s.admission)}>
                            Reset vote
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ── RESULTS ── */}
        {tab === "results" && (
          <section className="tab-content">
            <h2 className="tab-title">Live Results</h2>
            {FACULTIES.map(f => {
              const cs = [...candidates[f]].sort((a, b) => b.votes - a.votes);
              const total = cs.reduce((s, c) => s + c.votes, 0);
              return (
                <div key={f} className="results-block">
                  <div className="results-header">
                    <h3 className="results-faculty">{f}</h3>
                    <span className="results-total">{total} total votes</span>
                  </div>
                  {cs.map((c, i) => {
                    const pct = total ? Math.round((c.votes / total) * 100) : 0;
                    return (
                      <div key={c.id} className={`result-row${i === 0 && total > 0 ? " leading" : ""}`}>
                        <div className="result-rank">{i === 0 && total > 0 ? "★" : i + 1}</div>
                        <div className="result-avatar" style={{ background: c.color }}>{c.initials}</div>
                        <div className="result-info">
                          <div className="result-name">{c.name}</div>
                          <div className="result-bar-wrap">
                            <div className="result-bar" style={{ width: `${pct}%`, background: c.color }} />
                          </div>
                        </div>
                        <div className="result-stats">
                          <div className="result-votes">{c.votes}</div>
                          <div className="result-pct">{pct}%</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </section>
        )}

        {/* ── SETTINGS ── */}
        {tab === "settings" && (
          <section className="tab-content">
            <h2 className="tab-title">Settings</h2>

            <div className="settings-card">
              <div className="settings-row">
                <div>
                  <div className="settings-label">Election status</div>
                  <div className="settings-hint">Open or close voting for all students</div>
                </div>
                <label className="toggle-wrap">
                  <input type="checkbox" checked={electionOpen} onChange={e => { setElectionOpen(e.target.checked); showToast(e.target.checked ? "Election opened." : "Election closed."); }} />
                  <span className="toggle-track"><span className="toggle-thumb" /></span>
                  <span className={`status-badge ${electionOpen ? "open" : "closed"}`}>{electionOpen ? "Open" : "Closed"}</span>
                </label>
              </div>

              <div className="divider-line" />

              <div className="settings-row">
                <div>
                  <div className="settings-label">Reset all votes</div>
                  <div className="settings-hint">Clears every vote and allows all students to vote again. Irreversible.</div>
                </div>
                <button className="btn-danger-outline" onClick={() => setConfirmReset(true)}>Reset votes</button>
              </div>

              <div className="divider-line" />

              <div className="settings-row">
                <div>
                  <div className="settings-label">Export results</div>
                  <div className="settings-hint">Download current results as a CSV file</div>
                </div>
                <button className="btn-ghost" onClick={() => {
                  const rows = [["Faculty","Candidate","Votes","Percentage"]];
                  FACULTIES.forEach(f => {
                    const total = candidates[f].reduce((s,c)=>s+c.votes,0);
                    candidates[f].forEach(c => rows.push([f, c.name, c.votes, total ? ((c.votes/total)*100).toFixed(1)+"%" : "0%"]));
                  });
                  const csv = rows.map(r=>r.join(",")).join("\n");
                  const a = document.createElement("a");
                  a.href = "data:text/csv," + encodeURIComponent(csv);
                  a.download = "election_results.csv";
                  a.click();
                  showToast("Results exported.");
                }}>Export CSV</button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}