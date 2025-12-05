// client/src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import AdminLayout from "./pages/Admin/AdminLayout";
import AdminDashboard from "./pages/Admin/Dashboard";
import Courses from "./pages/Admin/Courses";
import Students from "./pages/Admin/Students";
import Payments from "./pages/Admin/Payments";
import Enrollments from "./pages/Admin/Enrollments";
import ProtectedRoute from "./components/ProtectedRoute";

// USER IMPORTS
import UserLayout from "./components/UserLayout/UserLayout";
import Home from "./pages/User/Home";
import CoursesList from "./pages/User/CoursesList";
import CourseDetails from "./pages/User/CourseDetails";
import LoginUser from "./pages/User/LoginUser";
import StudentDashboard from "./pages/User/StudentDashboard";
import EnrollPay from "./pages/User/EnrollPay";
import Receipt from "./pages/User/Receipt";
import StudentProfile from "./pages/User/StudentProfile";

function AdminLoginPlaceholder() {
  const doLogin = () => {
    localStorage.setItem("token", "dev-token");
    window.location.href = "/admin";
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Login (placeholder)</h2>
      <p>Varun will implement real authentication. This is temporary.</p>
      <button onClick={doLogin} style={{ padding: "8px 12px" }}>
        Login
      </button>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />

      <Routes>
        {/* ---------------------------
             USER ROUTES (PUBLIC)
         --------------------------- */}
        <Route path="/" element={<UserLayout />}>
          {/* Home */}
          <Route index element={<Home />} />

          {/* Course Pages */}
          <Route path="courses" element={<CoursesList />} />
          <Route path="courses/:id" element={<CourseDetails />} />

          {/* Login */}
          <Route path="user/login" element={<LoginUser />} />

          {/* Student Pages */}
          <Route path="student/dashboard" element={<StudentDashboard />} />
          <Route path="student/enrollpay" element={<EnrollPay />} />
          <Route path="student/receipt/:paymentId" element={<Receipt />} />
          <Route path="student/profile" element={<StudentProfile />} />
        </Route>

        {/* ---------------------------
             ADMIN ROUTES
         --------------------------- */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="courses" element={<Courses />} />
          <Route path="students" element={<Students />} />
          <Route path="payments" element={<Payments />} />
          <Route path="enrollments" element={<Enrollments />} />
        </Route>

        {/* Temporary Admin Login */}
        <Route path="/admin-login" element={<AdminLoginPlaceholder />} />

        {/* 404 */}
        <Route path="*" element={<div style={{ padding: 20 }}>404 - Not found</div>} />
      </Routes>
    </BrowserRouter>
  );
}
