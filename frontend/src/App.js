/* eslint-disable */
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import BookFacility from "./pages/BookFacility.jsx";
import MyBookings from "./pages/MyBookings.jsx";

function App() {
  const token = localStorage.getItem("token");
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/" />} />
        <Route path="/book" element={token ? <BookFacility /> : <Navigate to="/" />} />
        <Route path="/mybookings" element={token ? <MyBookings /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
