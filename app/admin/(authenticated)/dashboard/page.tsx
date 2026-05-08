"use client";

import React from 'react';
import Link from 'next/link';

export default function DashboardPage() {
  // These will be dynamic data in the future
  const stats = [
    { label: "Active Venues", value: "14", trend: "+2 this month" },
    { label: "Pending Approvals", value: "3", trend: "Requires Attention" },
    { label: "Active Customers", value: "128", trend: "+12 this month" },
    { label: "Total BIK Spent", value: "£4,250", trend: "Today" },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-black italic tracking-tighter text-slate-900">Admin Overview</h2>
        <p className="text-slate-500 text-sm">Welcome back. Here is the current status of the platform.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{stat.label}</p>
            <h3 className="text-3xl font-black text-slate-900">{stat.value}</h3>
            <p className="text-[10px] font-bold text-[#7eb3a3] mt-2">{stat.trend}</p>
          </div>
        ))}
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-black uppercase italic mb-4">Pending Audit Actions</h3>
          <p className="text-sm text-slate-600 mb-6">There are currently 3 venues awaiting your verification in the Audit Desk.</p>
          <Link href="/admin/audit-desk" className="inline-block bg-slate-900 text-white px-6 py-3 rounded-lg font-black text-xs uppercase hover:bg-slate-800 transition-colors">
            Go to Audit Desk
          </Link>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-black uppercase italic mb-4">System Alerts</h3>
          <div className="space-y-3">
             <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg text-red-700 text-xs font-bold">
                <span>⚠️</span> New Employer Onboarding Pending
             </div>
             <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg text-slate-600 text-xs font-bold">
                <span>✅</span> All systems nominal
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}