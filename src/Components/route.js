import React from "react";
import { Navigate } from "react-router-dom";

export function ProtectedRoute({ children }) {
  const student = sessionStorage.getItem("student");
  if (!student) return <Navigate to="/" replace />;
  return children;
}

export function AdminProtectedRoute({ children }) {
  const isAdmin = sessionStorage.getItem("admin") === "true";
  if (!isAdmin) return <Navigate to="/" replace />;
  return children;
}