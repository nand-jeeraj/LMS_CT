import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./auth/Login.jsx";
import FaceLogin from "./auth/FaceLogin.jsx";
import AttendanceOptions from "./auth/AttendanceOptions.jsx"; 
import Register from "./auth/Register.jsx";
import AuthNav from "./AuthNav";
import api from "./services/ep1";
import { AuthContext } from "./Authcontext";
import axios from "axios";
import global1 from "./global1";

export default function AuthApp() {
  const [authenticated, setAuthenticated] = useState(null);

  const checkAuth = () => {
    axios.get("/check-auth")
      .then(() => {
        setAuthenticated(true);
        global1.authenticated = true;
      })
      .catch(() => {
        setAuthenticated(false);
        global1.authenticated = false;
      });
  };

  useEffect(() => {
    checkAuth();
  }, []);

  if (authenticated === null) return <div>Loading…</div>;

  return (
    <AuthContext.Provider value={{ authenticated, setAuthenticated, checkAuth }}>
  <Routes>
  <Route path="/auth" element={<AuthNav />}>
    <Route index element={<AttendanceOptions />} />   
    <Route path="login" element={<Login />} />         
    <Route path="face-login" element={<FaceLogin />} /> 
    <Route path="login-options" element={<AttendanceOptions />} /> 
    <Route path="register" element={<Register />} />  
  </Route>
</Routes>

    </AuthContext.Provider>
  );
}