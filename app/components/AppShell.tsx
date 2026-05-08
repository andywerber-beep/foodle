"use client";

import React from "react";

interface AppShellProps {
  children: React.ReactNode;
  subHeader?: string;
}

export default function AppShell({ children, subHeader = "Partner Network" }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#F8FBFC] flex flex-col items-center font-[family-name:var(--font-numeric)]">
      {/* TOP LOGO AREA */}
      <header className="w-full pt-12 pb-6 flex flex-col items-center">
        <h1 className="text-5xl font-[family-name:var(--font-gochi)] text-[#1A1F36] tracking-tight">
          MENUB
        </h1>
        
        {/* SAGE GREEN SUB-HEADER */}
        <div className="mt-4 bg-[#86B3A0] px-8 py-2 rounded-full shadow-sm">
          <span className="text-white text-sm font-black uppercase tracking-[0.2em]">
            {subHeader}
          </span>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="w-full max-w-md px-6 pb-12">
        {children}
      </main>
    </div>
  );
}