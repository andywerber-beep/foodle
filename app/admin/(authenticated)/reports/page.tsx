"use client";

import React from "react";

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-black italic tracking-tighter text-slate-900">Financial Reports</h2>
        <p className="text-slate-500 text-sm">Access Sage accounting exports and P11D tax reporting tools.</p>
      </header>

      {/* Placeholder Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* P11D Report Card */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-black uppercase tracking-widest text-slate-900 mb-2">P11D Reports</h3>
          <p className="text-sm text-slate-500 mb-6">View and export employee Benefit-in-Kind declarations.</p>
          <div className="p-10 border-2 border-dashed border-slate-200 rounded-xl text-center">
            <p className="text-slate-400 font-bold uppercase text-xs">No P11D Data Available</p>
          </div>
        </div>

        {/* Sage Integration Card */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-black uppercase tracking-widest text-slate-900 mb-2">Sage Accounting</h3>
          <p className="text-sm text-slate-500 mb-6">Financial data sync from Sage One.</p>
          <div className="p-10 border-2 border-dashed border-slate-200 rounded-xl text-center">
            <p className="text-slate-400 font-bold uppercase text-xs">Awaiting Sage API Integration</p>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="bg-slate-900 p-6 rounded-2xl text-white flex justify-between items-center">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">System Status: Reports Read-Only</p>
        <button className="bg-[#7eb3a3] px-4 py-2 rounded-lg font-black text-xs uppercase text-white hover:bg-[#6a9e8e] transition-colors">
          Refresh Sync
        </button>
      </div>
    </div>
  );
}