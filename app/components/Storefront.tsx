"use client";

import React from "react";

export default function Storefront() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-12">
      
      {/* SECTION HEADER */}
      <div className="text-center mb-6">
        <h2 className="text-[10px] text-[#8E9AAF] uppercase tracking-[0.3em] font-black italic">
          Your Digital Storefront
        </h2>
      </div>

      {/* PROFESSIONAL PHOTO CAPTURE AREA */}
      <section className="bg-white p-6 rounded-[35px] shadow-sm border border-[#EBF5F3]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[9px] uppercase tracking-[0.2em] text-[#8E9AAF] font-black italic text-left">
            Digital Menu
          </h3>
          <span className="text-[9px] bg-[#EBF5F3] text-[#86B3A0] px-3 py-1 rounded-full font-black uppercase italic">
            Live on Map
          </span>
        </div>

        {/* Shrunken Professional Upload Card */}
        <label className="group relative h-32 bg-[#F8FBFC] rounded-[25px] border-2 border-dashed border-[#EBF5F3] flex flex-col items-center justify-center cursor-pointer hover:border-[#86B3A0] transition-all">
          <input type="file" accept="image/*,application/pdf" className="hidden" />
          <div className="flex flex-col items-center gap-1">
            <span className="text-xl mb-1 group-hover:scale-110 transition-transform">📸</span>
            <p className="text-[15px] font-[family-name:var(--font-gochi)] text-[#1A1F36] tracking-wide">
              Capture or Upload Menu
            </p>
            <p className="text-[8px] text-[#BCCAD6] uppercase tracking-widest font-black">
              PDF, PNG or JPG
            </p>
          </div>
        </label>
      </section>

      {/* LIVE OFFERS SECTION */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-[9px] uppercase tracking-[0.2em] text-[#8E9AAF] font-black italic text-left">
            Active Offers
          </h3>
        </div>

        {/* Add Offer Button */}
        <button className="w-full py-4 bg-white border-2 border-dashed border-[#EBF5F3] rounded-[25px] flex items-center justify-center gap-2 hover:bg-[#F8FBFC] transition-all group">
          <span className="text-[15px] font-[family-name:var(--font-gochi)] text-[#1A1F36]">
            + Create Live Offer
          </span>
        </button>

        {/* Active Offer Card */}
        <div className="bg-[#86B3A0] p-5 rounded-[30px] shadow-md flex items-center justify-between">
          <div>
            <p className="text-[8px] text-white/70 font-black uppercase tracking-widest">Current Highlight</p>
            <h4 className="text-xl text-white font-[family-name:var(--font-gochi)] leading-tight">20% Off All Mains</h4>
          </div>
          <div className="w-8 h-8 bg-[#1A1F36] rounded-full flex items-center justify-center text-white text-[10px]">
            ✏️
          </div>
        </div>
      </section>
    </div>
  );
}