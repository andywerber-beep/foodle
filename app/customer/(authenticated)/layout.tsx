"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const [isBooting, setIsBooting] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const timer = setTimeout(() => setIsBooting(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (isBooting) {
    return (
      <div className="fixed inset-0 bg-[#7eb3a3] flex flex-col items-center justify-center z-[999] [perspective:1000px]">
        <style jsx>{`
          @keyframes flip-logo {
            0% { transform: rotateY(0deg); }
            100% { transform: rotateY(360deg); }
          }
          .animate-flip-logo {
            animation: flip-logo 3s linear forwards;
          }
        `}</style>
        
        <h1 className="font-brand text-white text-6xl font-black italic uppercase tracking-tighter animate-flip-logo drop-shadow-lg [backface-visibility:hidden]">
          MENUB
        </h1>
        
        <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em] mt-12 opacity-0 animate-[fade-in_1s_ease-in_forwards_2s]">
          Authenticating
        </p>

        <style jsx global>{`
          @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        `}</style>
      </div>
    );
  }

  const navItems = [
    { name: "Home", path: "/customer/home", icon: "◈" },
    { name: "Map", path: "/customer/venues", icon: "◎" },
    { name: "Offers", path: "/customer/offers", icon: "🏷️" },
    { name: "Account", path: "/customer/account", icon: "👤" },
  ];

  return (
    <div className="min-h-screen bg-[#fdfdfd] flex flex-col">
      <main className="flex-grow pb-40 w-full max-w-lg mx-auto">
        {children}
      </main>
      
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-sm h-20 bg-[#7eb3a3] rounded-[32px] shadow-[0_20px_50px_rgba(126,179,163,0.4)] flex items-center justify-around px-4 z-[100] border border-white/20 backdrop-blur-md text-white">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link 
              key={item.path} 
              href={item.path}
              className={`flex flex-col items-center justify-center gap-1 transition-all duration-300 ${
                isActive ? "scale-110 opacity-100" : "opacity-60 hover:opacity-100"
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className={`text-[9px] font-black uppercase tracking-tighter ${isActive ? "text-white" : "text-white/70"}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}