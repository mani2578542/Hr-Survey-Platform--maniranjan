import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthProvider from "./context/AuthProvider";
import Navbar from "./components/Layout/Navbar";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";
import Dashboard from "./components/Dashboard";
import GroupDetail from "./components/Group/GroupDetail";
import EmployeeSurvey from "./components/Survey/EmployeeSurvey";
import PrivateRoute from "./utils/PrivateRoute";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
         <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
         
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/group/:groupId" element={<PrivateRoute><GroupDetail /></PrivateRoute>} />
          <Route path="/survey/:token" element={<EmployeeSurvey />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}