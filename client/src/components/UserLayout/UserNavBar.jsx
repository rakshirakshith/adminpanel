// client/src/components/UserLayout/UserNavBar.jsx
import React from "react";
import { Link, NavLink } from "react-router-dom";
import DarkToggle from "../DarkToggle";
import { User } from "lucide-react";

export default function UserNavBar() {
  return (
    <nav className="sticky top-0 z-50 glass-card px-6 py-3 flex items-center justify-between">
      <Link to="/" className="text-xl font-semibold text-indigo-600">
        MyAcademy
      </Link>

      <div className="flex items-center gap-5">
        <div className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
          <NavLink to="/" className={({isActive}) => isActive ? "text-indigo-600 font-semibold" : "hover:text-indigo-500 transition"}>Home</NavLink>
          <NavLink to="/courses" className={({isActive}) => isActive ? "text-indigo-600 font-semibold" : "hover:text-indigo-500 transition"}>Courses</NavLink>
          <NavLink to="/student/dashboard" className={({isActive}) => isActive ? "text-indigo-600 font-semibold" : "hover:text-indigo-500 transition"}>Dashboard</NavLink>
        </div>

        <DarkToggle />

        <Link to="/user/login" className="ml-2 px-3 py-1 rounded-lg border bg-white/10 hover:bg-white/20 transition flex items-center gap-2">
          <User size={16} /> <span className="hidden sm:inline">Login</span>
        </Link>
      </div>
    </nav>
  );
}
