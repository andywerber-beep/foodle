"use client";

import React from "react";

export default function SettingsPage() {
  return (
    <div className="max-w-md mx-auto p-6 pb-32">
      {/* CENTRALLY ALIGNED NAVY HEADER - PARTNER REMOVED */}
      <div className="flex flex-col items-center mb-12 pt-4 text-center">
        <h1 className="text-5xl font-[family-name:var(--font-gochi)] text-[#1A1F36]">
          MENUB
        </h1>
      </div>

      {/* BUSINESS DETAILS SECTION (Reduced 30%) */}
      <div className="mb-6 px-2">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-black mb-3 ml-2 italic">
          Business Details
        </h3>
        <div className="bg-white rounded-[30px] shadow-sm border border-[#EBF5F3] overflow-hidden">
          {["Update Storefront", "View Signed Agreement", "Hygiene & Compliance"].map((item, i) => (
            <button 
              key={item} 
              className={`w-full py-4 px-6 flex items-center justify-between hover:bg-[#F8FBFC] transition-colors ${
                i !== 2 ? 'border-b border-[#F8FBFC]' : ''
              }`}
            >
              <span className="font-black uppercase italic text-[12px] text-[#1A1F36] tracking-tight">
                {item}
              </span>
              <span className="text-[#BCCAD6] text-xs">→</span>
            </button>
          ))}
        </div>
      </div>

      {/* SUPPORT HUB SECTION (Reduced 30%) */}
      <div className="px-2">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-black mb-3 ml-2 italic">
          Support Hub
        </h3>
        <div className="bg-white rounded-[30px] shadow-sm border border-[#EBF5F3] overflow-hidden">
          <button className="w-full py-4 px-6 flex items-center justify-between border-b border-[#F8FBFC] hover:bg-[#F8FBFC]">
            <span className="font-black uppercase italic text-[12px] text-[#1A1F36] tracking-tight">
              Contact Support
            </span>
            <span className="text-[#BCCAD6] text-xs">→</span>
          </button>
          <button className="w-full py-4 px-6 flex items-center justify-between hover:bg-[#F8FBFC]">
            <span className="font-black uppercase italic text-[12px] text-[#1A1F36] tracking-tight">
              App Feedback
            </span>
            <span className="text-[#BCCAD6] text-xs">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}