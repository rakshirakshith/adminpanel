import React from "react";
import { Navigate } from "react-router-dom";

/**
 * Very small protected route wrapper.
 * It checks localStorage for "token". Replace with real auth later.
 *
 * Usage:
 * <Route path="/admin/*" element={<ProtectedRoute><AdminLayout/></ProtectedRoute>} />
 */
export default function ProtectedRoute({ children }){
  const token = localStorage.getItem("token");
  if (!token) {
    // redirect to login (Varun is doing auth; ensure login lives at /login)
    return <Navigate to="/login" replace />;
  }
  return children;
}
