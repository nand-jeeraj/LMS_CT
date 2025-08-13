import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AuthApp from "./AuthApp";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/auth" replace />} />
      <Route path="/auth/*" element={<AuthApp />} />
      {/* Other routes... */}
    </Routes>
  );
}

