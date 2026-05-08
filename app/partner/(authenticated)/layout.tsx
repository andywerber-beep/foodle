"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path || pathname === `${path}/`;
  };

  const navItems = [
    { name: "Earnings", path: "/partner/success" },
    { name: "Storefront", path: "/partner/menu" },
    { name: "Profile", path: "/partner/settings" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FBFC] pb-32 font-[family-name:var(--font-gochi)]">
      {/* Main Content Area */}
      <main className="animate-in fade-in duration-700">
        {children}
      </main>

      {/* MINIMALIST TEXT-ONLY NAVIGATION */}
      <nav className="fixed bottom-10 left-8 right-8 h-16 bg-white/95 backdrop-blur-xl rounded-[35px] border border-[#EBF5F3] shadow-[0_15px_40px_rgba(134,179,160,0.1)] flex items-center justify-around px-2 z-50">
        {navItems.map((item) => (
          <Link 
            key={item.path} 
            href={item.path} 
            className="flex flex-col items-center justify-center relative h-full flex-1"
          >
            <span 
              className={`text-[13px] transition-all duration-300 tracking-[0.1em] ${
                isActive(item.path) 
                  ? 'text-[#86B3A0] scale-110' 
                  : 'text-[#BCCAD6]'
              }`}
            >
              {item.name}
            </span>
            
            {/* Active State Indicator Dot */}
            {isActive(item.path) && (
              <div className="absolute bottom-3 w-1 h-1 bg-[#86B3A0] rounded-full" />
            )}
          </Link>
        ))}
      </nav>
    </div>
  );
}