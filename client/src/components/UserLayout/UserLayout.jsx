import React from "react";
import { Outlet } from "react-router-dom";
import UserNavBar from "./UserNavBar";

export default function UserLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
      <UserNavBar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Outlet />
      </div>
    </div>
  );
}
