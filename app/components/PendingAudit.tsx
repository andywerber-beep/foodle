"use client";

import React from "react";
import AppShell from "./AppShell";

interface PendingAuditProps {
  isMissingDocs?: boolean;
  onUploadClick?: () => void;
}

export default function PendingAudit({ isMissingDocs, onUploadClick }: PendingAuditProps) {
  return (
    <AppShell subHeader="Audit in Progress">
      <div className="w-full bg-white rounded-[40px] p-12 shadow-sm border border-[#EBF5F3] text-center flex flex-col items-center">
        {/* ICON */}
        <div className="w-24 h-24 bg-[#F8FBFC] rounded-full flex items-center justify-center mb-8 border border-[#EBF5F3]">
          <span className="text-5xl">📋</span>
        </div>

        {/* TEXT CONTENT */}
        <h2 className="text-2xl text-[#1A1F36] mb-4 font-black italic uppercase tracking-tight">
          Verification Pending
        </h2>
        
        <p className="text-[#8E9AAF] leading-relaxed mb-8 font-[family-name:var(--font-numeric)] font-medium">
          Our compliance team is currently auditing your vault. You will be notified as soon as your venue is live.
        </p>

        {/* CONDITIONAL UPLOAD BUTTON */}
        {isMissingDocs && (
          <button 
            onClick={onUploadClick}
            className="w-full py-5 bg-[#86B3A0] text-[#1A1F36] rounded-[30px] text-sm shadow-md hover:shadow-lg transition-all font-black italic tracking-[0.2em] uppercase"
          >
            Update Documents
          </button>
        )}
      </div>
    </AppShell>
  );
}