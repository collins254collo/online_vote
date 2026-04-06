import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import { ProtectedRoute, AdminProtectedRoute } from "./Components/route";
import AdminPage from "./Components/AdminPage";
import VoteEng from "./Components/EduVote";
import VoteSci from "./Components/SciVote";
import VoteLaw from "./Components/LawVote";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Login />} />

        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminPage />
            </AdminProtectedRoute>
          }
        />

        {/* Faculty vote pages — student guard */}
        <Route path="/vote/eng" element={<ProtectedRoute><VoteEng /></ProtectedRoute>} />
        <Route path="/vote/sci" element={<ProtectedRoute><VoteSci /></ProtectedRoute>} />
        <Route path="/vote/law" element={<ProtectedRoute><VoteLaw /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;