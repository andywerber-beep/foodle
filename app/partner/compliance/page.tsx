"use client";

import React, { useState } from "react";

export default function PartnerAgreement() {
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic: In the future, this triggers the API 'push' to the Admin Engine
    setSubmitted(true);
  };

  // --- SUCCESS STATE: Verification Pending ---
  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f9fbf9] flex flex-col items-center justify-center p-6 text-[#2d2d2d] font-sans text-center">
        <div className="max-w-md w-full">
          <div className="mb-10 inline-block px-10 py-5 bg-white rounded-3xl shadow-sm border border-[#eeeeee]">
            <h1 className="font-brand text-5xl font-bold text-[#7eb3a3]">MENUB</h1>
          </div>
          
          <div className="bg-white rounded-[40px] shadow-sm border border-[#eeeeee] p-12 space-y-6">
            <span className="text-6xl block mb-4">⏳</span>
            <h2 className="text-3xl font-black text-[#7eb3a3] uppercase tracking-tight">
              Verification Pending
            </h2>
            <div className="h-1 w-20 bg-[#7eb3a3] mx-auto rounded-full mb-6"></div>
            <p className="text-[#666666] text-lg leading-relaxed font-sans">
              Your documents have been securely transmitted to the MENUB Admin Team. 
              <br /><br />
              We are currently reviewing your application for compliance. You will be notified as soon as your venue is live.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // --- INITIAL STATE: Agreement & T's and C's ---
  return (
    <div className="min-h-screen bg-[#f9fbf9] flex flex-col items-center justify-center p-6 text-[#2d2d2d] font-sans">
      <div className="max-w-md w-full text-center">
        
        <div className="mb-10 inline-block px-10 py-5 bg-white rounded-3xl shadow-sm border border-[#eeeeee]">
          <h1 className="font-brand text-5xl font-bold text-[#7eb3a3]">MENUB</h1>
        </div>

        <div className="bg-white rounded-[40px] shadow-sm border border-[#eeeeee] p-10 text-left">
          <h2 className="text-2xl font-black mb-6 uppercase tracking-tight text-slate-800">Partner Agreement</h2>
          
          <div className="h-72 overflow-y-scroll p-6 bg-[#fcfcfc] border border-[#eeeeee] rounded-2xl mb-8 text-sm text-[#444444] leading-relaxed">
            <h3 className="font-black text-slate-800 mb-2 uppercase text-xs">1. Commission</h3>
            <p className="mb-4 font-bold text-[#7eb3a3]">The Partner agrees to a 7.5% commission on all transactions processed through the MENUB platform.</p>
            
            <h3 className="font-black text-slate-800 mb-2 uppercase text-xs">2. Pricing</h3>
            <p className="mb-4">The Partner shall ensure that the prices listed on the MENUB App match their in-venue pricing at all times.</p>
            
            <h3 className="font-black text-slate-800 mb-2 uppercase text-xs">3. Food Safety</h3>
            <p className="mb-4">The Partner confirms they maintain a valid Food Hygiene Rating. MENUB reserves the right to suspend any venue that falls below a 3-star rating.</p>
            
            <h3 className="font-black text-slate-800 mb-2 uppercase text-xs">4. Verification</h3>
            <p className="mb-4">Use of the platform is subject to manual verification of ID and Hygiene documents by the MENUB Admin Team.</p>
            
            <h3 className="font-black text-slate-800 mb-2 uppercase text-xs">5. Binding Agreement</h3>
            <p className="mb-4">[FULL LEGAL TEXT TO BE INSERTED BY LEGAL TEAM]. By clicking "Agree," you acknowledge that you are entering into a binding agreement with MENUB.</p>
            
            <p className="text-xs text-[#999999] mt-8 italic">End of Agreement Document</p>
          </div>

          <form onSubmit={handleFinalSubmit} className="space-y-6">
            <label className="flex items-start gap-4 cursor-pointer">
              <input 
                type="checkbox" 
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 w-6 h-6 rounded-lg border-[#eeeeee] text-[#7eb3a3] focus:ring-[#7eb3a3]"
              />
              <span className="text-sm font-black leading-tight text-slate-800 uppercase tracking-tight">
                I have read and agree to the MENUB Partner Agreement and T&Cs
              </span>
            </label>

            <button 
              type="submit"
              disabled={!agreed}
              className={`w-full py-5 rounded-2xl font-black text-xl shadow-lg transition-all mt-4 uppercase ${
                agreed 
                  ? "bg-[#7eb3a3] text-white hover:bg-[#6a9e8f]" 
                  : "bg-[#eeeeee] text-[#aaaaaa] cursor-not-allowed shadow-none"
              }`}
            >
              Confirm
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}