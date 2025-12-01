// client/src/pages/Admin/Header.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    // redirect to admin login
    window.location.href = "/admin/login";
  };

  return (
    <header className="w-full flex items-center justify-between px-4 py-3 bg-white border-b">
      <div className="flex items-center gap-4">
        <Link to="/admin" className="text-lg font-bold">
          Institute Admin
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleLogout}
          className="px-3 py-1 bg-red-600 text-white rounded"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
