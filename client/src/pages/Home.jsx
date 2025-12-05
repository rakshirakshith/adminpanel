import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="py-12">
      {/* Hero Section */}
      <div className="text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
          Upgrade Your Skills with <span className="text-indigo-600">MyAcademy</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Access modern courses, learn at your pace, and grow with certified, industry-aligned content.
        </p>

        <div className="mt-6 flex justify-center gap-3">
          <Link to="/courses" className="glass-button px-6 py-3 rounded-xl text-lg">
            Browse Courses
          </Link>
          <Link to="/user/login" className="px-6 py-3 rounded-xl border bg-white/30 backdrop-blur-lg text-slate-700 hover:bg-white/40 transition">
            Login
          </Link>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="glass-card glass-hover p-6 text-center">
          <div className="text-indigo-600 text-4xl mb-3">📘</div>
          <h3 className="text-xl font-semibold mb-2 text-slate-800">Expert Courses</h3>
          <p className="text-slate-600">Structured content created by industry professionals.</p>
        </div>

        <div className="glass-card glass-hover p-6 text-center">
          <div className="text-indigo-600 text-4xl mb-3">⏱️</div>
          <h3 className="text-xl font-semibold mb-2 text-slate-800">Learn Anytime</h3>
          <p className="text-slate-600">Access lessons anywhere and continue learning on your schedule.</p>
        </div>

        <div className="glass-card glass-hover p-6 text-center">
          <div className="text-indigo-600 text-4xl mb-3">🎓</div>
          <h3 className="text-xl font-semibold mb-2 text-slate-800">Certified</h3>
          <p className="text-slate-600">Get certified after completing any course successfully.</p>
        </div>
      </div>
    </div>
  );
}
