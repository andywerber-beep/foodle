"use client";

import React, { useState } from "react";

export default function PartnerDashboard() {
  const [view, setView] = useState<"daily" | "monthly">("daily");

  const stats = {
    daily: { nett: "0.00", gross: "0.00" },
    monthly: { nett: "0.00", gross: "0.00" }
  };

  return (
    <div className="min-h-screen bg-[#F8FBFC] flex flex-col items-center py-12 px-6 text-[#1A1F36]">
      <div className="max-w-md w-full space-y-10">
        
        {/* CORRECTED NAVY HEADER - NO PILL */}
        <div className="text-center pt-4">
          <h1 className="text-5xl font-[family-name:var(--font-gochi)] text-[#1A1F36]">
            MENUB
          </h1>
        </div>

        {/* REFINED TOGGLE SWITCH */}
        <div className="bg-[#EBF5F3] p-1.5 rounded-2xl flex gap-2">
          <button 
            onClick={() => setView("daily")}
            className={`flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[11px] transition-all ${
              view === "daily" ? "bg-[#86B3A0] text-white shadow-md" : "text-[#8E9AAF]"
            }`}
          >
            Daily
          </button>
          <button 
            onClick={() => setView("monthly")}
            className={`flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[11px] transition-all ${
              view === "monthly" ? "bg-[#86B3A0] text-white shadow-md" : "text-[#8E9AAF]"
            }`}
          >
            Monthly
          </button>
        </div>

        {/* MAIN REVENUE DISPLAY */}
        <div className="space-y-6">
          
          {/* NETT EARNINGS CARD */}
          <div className="bg-white rounded-[40px] shadow-sm border border-[#EBF5F3] p-10 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-[#86B3A0]"></div>
            <p className="text-[10px] font-black text-[#8E9AAF] uppercase tracking-[0.2em] mb-2 italic">
              Nett Earnings
            </p>
            <h2 className="text-6xl font-[family-name:var(--font-gochi)] text-[#86B3A0] mb-2">
              £{view === "daily" ? stats.daily.nett : stats.monthly.nett}
            </h2>
            <p className="text-[9px] text-[#BCCAD6] uppercase tracking-widest font-black">
              After 7.5% MENUB Commission
            </p>
          </div>

          {/* GROSS TAKINGS CARD */}
          <div className="bg-white/60 rounded-[30px] border border-[#EBF5F3] p-6 text-center">
            <p className="text-[10px] font-black text-[#8E9AAF] uppercase tracking-widest mb-1 italic">
              Gross Takings
            </p>
            <h3 className="text-2xl font-black text-[#1A1F36]">
              £{view === "daily" ? stats.daily.gross : stats.monthly.gross}
            </h3>
          </div>

        </div>

        {/* LIVE STATUS INDICATOR */}
        <div className="flex items-center justify-center gap-3 pt-4">
          <div className="w-2 h-2 bg-[#86B3A0] rounded-full animate-pulse"></div>
          <p className="text-[10px] font-black text-[#86B3A0] uppercase tracking-[0.3em] italic">
            Venue Live on Map
          </p>
        </div>

        {/* HELPFUL FOOTER */}
        <p className="text-center text-[#BCCAD6] text-[9px] font-black uppercase tracking-widest px-10 leading-relaxed italic">
          Payments are processed automatically and settled to your bank account.
        </p>

      </div>
    </div>
  );
}