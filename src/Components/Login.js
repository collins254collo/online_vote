import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const STUDENTS = [
  { admission: "COM2023021", password: "pass123", name: "Lidon Thuranira",  faculty: "SCI" },
  { admission: "COM2023014", password: "pass123", name: "Mark Mukaria",   faculty: "ENG" },
  { admission: "BUS2022010", password: "pass123", name: "Carol Momanyi",  faculty: "BUS" },
  { admission: "MED2020005", password: "pass123", name: "David Muinde",    faculty: "MED" },
  { admission: "SCI2023003", password: "pass123", name: "Esther Njeri",   faculty: "SCI" },
  { admission: "LAW2021008", password: "pass123", name: "Felix Otieno",   faculty: "LAW" },
];

const ADMIN = { username: "admin", password: "admin123" };

const FACULTY_ROUTES = {
  ENG: "/vote/eng",
  BUS: "/vote/bus",
  MED: "/vote/med",
  SCI: "/vote/sci",
  ART: "/vote/art",
  LAW: "/vote/law",
};

export function voteKey(admission) {
  return `voted_${admission.toUpperCase()}`;
}

export function hasVoted(admission) {
  return localStorage.getItem(voteKey(admission)) === "true";
}

function Login() {
  const [admissionNumber, setAdmissionNumber] = useState("");
  const [password, setPassword]               = useState("");
  const [error, setError]                     = useState("");
  const [loading, setLoading]                 = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
    setError("");
    if (!admissionNumber || !password) {
      setError("Please fill in all fields.");
      return;
    }

    const student = STUDENTS.find(
      (s) =>
        s.admission.toUpperCase() === admissionNumber.trim().toUpperCase() &&
        s.password === password
    );

    if (!student) {
      setError("Invalid admission number or password.");
      return;
    }

    if (hasVoted(student.admission)) {
      setError("You have already voted. Each student may only vote once.");
      return;
    }

    const route = FACULTY_ROUTES[student.faculty];
    if (!route) {
      setError("Your faculty is not configured. Contact admin.");
      return;
    }

    setLoading(true);
    sessionStorage.setItem("student", JSON.stringify(student));

    setTimeout(() => {
      setLoading(false);
      navigate(route, { state: { student } });
    }, 700);
  };

  const handleAdmin = () => {
    setError("");
    const username = admissionNumber.trim();

    if (!username || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (username === ADMIN.username && password === ADMIN.password) {
      sessionStorage.setItem("admin", "true");
      navigate("/admin");
    } else {
      setError("Invalid admin credentials.");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div className="login-page">
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      <div className="login-card">
        <div className="badge">
          <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="13" stroke="white" strokeWidth="1.5" />
            <path d="M8 14l4 4 8-8" stroke="white" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <h1 className="login-title">Student Portal</h1>
        <p className="login-sub">Campus Online Voting System</p>

        <div className="login-form">
          <div className="input-group">
            <label>Admission Number</label>
            <input
              type="text"
              placeholder="e.g. ENG2021001  or  admin"
              value={admissionNumber}
              onChange={(e) => setAdmissionNumber(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          {error && (
            <div className={`login-error${error.includes("already voted") ? " voted" : ""}`}>
              {error.includes("already voted") && <span className="error-icon">🔒</span>}
              {error}
            </div>
          )}

          <button
            className={`btn-primary${loading ? " loading" : ""}`}
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? <span className="spinner" /> : "Login"}
          </button>

          <div className="divider"><span>or</span></div>

          <button className="btn-secondary" onClick={handleAdmin}>
            Admin Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;