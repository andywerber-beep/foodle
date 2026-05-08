"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function PartnerLocation() {
  const router = useRouter();

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    // FIX: Routing to Page 3 (Compliance) instead of skipping to the end
    router.push("/partner/compliance");
  };

  return (
    <div className="min-h-screen bg-[#f9fbf9] flex flex-col items-center justify-center p-6 text-[#2d2d2d] font-sans text-center">
      <div className="max-w-md w-full">
        
        {/* Branding Logo */}
        <div className="mb-10 inline-block px-10 py-5 bg-white rounded-3xl shadow-sm border border-[#eeeeee]">
          <h1 className="font-brand text-5xl font-bold text-[#7eb3a3]">MENUB</h1>
        </div>

        <div className="bg-white rounded-[40px] shadow-sm border border-[#eeeeee] p-10 space-y-10 text-left">
          
          {/* Section 1: ID Upload */}
          <div className="space-y-4">
            <h2 className="text-xl font-black uppercase text-slate-800 text-center tracking-tight">Upload Passport or Driving Licence</h2>
            <p className="text-[#7eb3a3] font-black text-[10px] text-center uppercase tracking-widest">
              Legally Required
            </p>
            <div className="relative">
              <input 
                type="file" 
                accept="image/*,.pdf"
                capture="environment"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div className="py-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 flex flex-col items-center hover:border-[#7eb3a3] transition-colors">
                <span className="text-3xl mb-2">📁</span>
                <span className="text-xs font-black text-[#7eb3a3] uppercase tracking-widest text-center">Select File or Take Photo</span>
              </div>
            </div>
          </div>

          <hr className="border-[#eeeeee]" />

          {/* Section 2: Hygiene Rating Upload */}
          <div className="space-y-4">
            <h2 className="text-xl font-black uppercase text-slate-800 text-center tracking-tight">Upload Hygiene Rating Certificate</h2>
            <p className="text-[#7eb3a3] font-black text-[10px] text-center uppercase tracking-widest">
              Photo Required for Verification
            </p>
            <div className="relative">
              <input 
                type="file" 
                accept="image/*,.pdf"
                capture="environment"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div className="py-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 flex flex-col items-center hover:border-[#7eb3a3] transition-colors">
                <span className="text-3xl mb-2">📁</span>
                <span className="text-xs font-black text-[#7eb3a3] uppercase tracking-widest text-center">Select File or Take Photo</span>
              </div>
            </div>
          </div>

          {/* Updated Navigation Button */}
          <button 
            onClick={handleNext}
            className="w-full py-5 bg-[#7eb3a3] text-white rounded-2xl font-black text-xl shadow-lg hover:bg-[#6a9e8f] transition-all mt-4 uppercase"
          >
            Next
          </button>

        </div>
      </div>
    </div>
  );
}