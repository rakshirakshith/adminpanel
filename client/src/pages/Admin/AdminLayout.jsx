// client/src/pages/Admin/AdminLayout.jsx
import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import Header from "./Header";

export default function AdminLayout() {
  const navItems = [
    { to: "/admin", label: "Dashboard", exact: true },
    { to: "/admin/courses", label: "Courses" },
    { to: "/admin/students", label: "Students" },
    { to: "/admin/enrollments", label: "Enrollments" },
    { to: "/admin/payments", label: "Payments" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-56 bg-white border-r min-h-[calc(100vh-56px)] p-4">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.exact}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6">
          <div className="bg-white rounded shadow p-6 min-h-[60vh]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
