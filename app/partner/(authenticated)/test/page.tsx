"use client";

import React from "react";
import Storefront from "../../../components/Storefront";

export default function BrandPreviewPage() {
  return (
    <div className="min-h-screen bg-[#F8FBFC] p-8">
      {/* THE SINGLE BRAND ANCHOR - NAVY LOGO */}
      <div className="flex flex-col items-center mb-10 pt-4 text-center">
        <h1 className="text-5xl font-[family-name:var(--font-gochi)] text-[#1A1F36] mb-4">
          MENUB
        </h1>
        <div className="flex items-center gap-2">
          {/* Status Indicator */}
          <div className="w-2 h-2 bg-[#86B3A0] rounded-full animate-pulse" />
          <p className="text-[10px] text-[#86B3A0] uppercase tracking-[0.3em] font-black italic">
            Verified & Active
          </p>
        </div>
      </div>

      {/* STOREFRONT COMPONENT (Now with the slim capture box) */}
      <Storefront />
    </div>
  );
}