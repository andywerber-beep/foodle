"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function PartnerVerified() {
  const router = useRouter();

  const handleProceed = () => {
    // This will lead to the next stage of the architecture: Menu Upload
    router.push("/partner/menu");
  };

  return (
    <div className="min-h-screen bg-[#f9fbf9] flex flex-col items-center justify-center p-6 text-[#2d2d2d] font-sans text-center">
      <div className="max-w-md w-full">
        
        {/* Branding Logo */}
        <div className="mb-10 inline-block px-10 py-5 bg-white rounded-3xl shadow-sm border border-[#eeeeee]">
          <h1 className="font-brand text-5xl font-bold text-[#7eb3a3]">MENUB</h1>
        </div>

        <div className="bg-white rounded-[40px] shadow-sm border border-[#eeeeee] p-12 space-y-8">
          
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="w-24 h-24 bg-[#f0f9f6] rounded-full flex items-center justify-center border-2 border-[#7eb3a3]">
              <span className="text-5xl text-[#7eb3a3]">✓</span>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-[#7eb3a3] uppercase tracking-tight">
              Successfully Verified
            </h2>
            <div className="h-1 w-16 bg-[#7eb3a3] mx-auto rounded-full"></div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-black leading-tight">
              Welcome to MENUB. <br />
              You are now a Virtual Canteen.
            </h3>
            
            <p className="text-[#666666] text-sm leading-relaxed px-4">
              Your documents have been approved by the MENUB Admin Team. 
              Your venue is now active in our network.
            </p>
          </div>

          <div className="pt-4">
            <p className="text-black font-black text-center text-xs uppercase tracking-widest mb-6">
              Proceed to uploading your menus and offers
            </p>
            
            <button 
              onClick={handleProceed}
              className="w-full py-5 bg-[#7eb3a3] text-white rounded-2xl font-black text-xl shadow-lg hover:bg-[#6a9e8f] transition-all"
            >
              Build My Digital Storefront
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}