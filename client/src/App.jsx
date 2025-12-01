// client/src/App.jsx
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";

import AdminLayout from "./pages/Admin/AdminLayout";
import AdminDashboard from "./pages/Admin/Dashboard";
import Courses from "./pages/Admin/Courses";
import Students from "./pages/Admin/Students";
import Payments from "./pages/Admin/Payments";
import Enrollments from "./pages/Admin/Enrollments";

import AppToaster from "./components/AppToaster";

/* ------------------------------------------------------------------
   Protected Admin Route
------------------------------------------------------------------- */
function ProtectedAdminRoute({ children }) {
  const token = localStorage.getItem("adminToken");
  if (!token) return <Navigate to="/admin/login" replace />;
  return children;
}

/* ------------------------------------------------------------------
   TEMPORARY ADMIN LOGIN (Varun will replace)
------------------------------------------------------------------- */
function AdminLogin() {
  const doLogin = () => {
    localStorage.setItem("adminToken", "dev-admin-token");
    window.location.href = "/admin";
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Login (temporary)</h2>
      <p>Varun will implement the real login later.</p>
      <button
        onClick={doLogin}
        style={{
          padding: "8px 12px",
          background: "#2563eb",
          color: "white",
          borderRadius: "6px",
          border: "none",
        }}
      >
        Admin Login (dev)
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------
   Regular Home and User Login (temporary)
------------------------------------------------------------------- */
function Login() {
  const doLogin = () => {
    localStorage.setItem("token", "dev-token");
    window.location.href = "/admin";
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User Login (temporary)</h2>
      <p>Will be replaced by Varun later.</p>
      <button
        onClick={doLogin}
        style={{
          padding: "8px 12px",
          background: "#2563eb",
          color: "white",
          borderRadius: "6px",
          border: "none",
        }}
      >
        Login
      </button>
    </div>
  );
}

function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Institute Portal</h1>
      <p>
        <Link to="/admin">Go to Admin Panel</Link>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------
   MAIN APP COMPONENT
------------------------------------------------------------------- */
export default function App() {
  return (
    <BrowserRouter>
      <AppToaster /> {/* 🔥 Toaster visible everywhere */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Panel */}
        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminLayout />
            </ProtectedAdminRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="courses" element={<Courses />} />
          <Route path="students" element={<Students />} />
          <Route path="payments" element={<Payments />} />
          <Route path="enrollments" element={<Enrollments />} />
        </Route>

        {/* 404 */}
        <Route
          path="*"
          element={<div style={{ padding: 20 }}>404 - Not Found</div>}
        />
      </Routes>
    </BrowserRouter>
  );
}
