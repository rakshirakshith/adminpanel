import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="py-12">
      {/* Hero */}
      <div className="text-center mb-12 fade-in">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-3">
          Learn industry-ready skills with <span className="text-indigo-600">MyAcademy</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Practical, hands-on courses you can complete at your own pace. Join thousands of learners.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link to="/courses" className="glass-button px-6 py-3 rounded-xl text-lg">
            Browse Courses
          </Link>
          <Link to="/user/login" className="px-6 py-3 rounded-xl border bg-white/30 backdrop-blur-lg text-slate-700 hover:bg-white/40 transition">
            Login
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="glass-card glass-hover p-6 text-center">
          <div className="text-indigo-600 text-4xl mb-3">📘</div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">Expert Courses</h3>
          <p className="text-slate-600">Created by industry practitioners with real-world examples.</p>
        </div>

        <div className="glass-card glass-hover p-6 text-center">
          <div className="text-indigo-600 text-4xl mb-3">⏱️</div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">Learn Anytime</h3>
          <p className="text-slate-600">Flexible, self-paced lessons you can access anytime.</p>
        </div>

        <div className="glass-card glass-hover p-6 text-center">
          <div className="text-indigo-600 text-4xl mb-3">🎓</div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">Certificate</h3>
          <p className="text-slate-600">Get a certificate after successfully completing courses.</p>
        </div>
      </div>
    </div>
  );
}
