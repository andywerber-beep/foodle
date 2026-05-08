"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const router = useRouter();
  const [uniqueId, setUniqueId] = useState("");
  
  // Expanded Preferences State
  const [dietary, setDietary] = useState({
    vegan: false,
    glutenFree: false,
    dairyFree: false,
    vegetarian: false,
  });

  const [cuisines, setCuisines] = useState({
    italian: false,
    chinese: false,
    indian: false,
    thai: false,
    bagels: false,
    sandwiches: false,
    mexican: false,
  });

  const toggleDiet = (key: keyof typeof dietary) => {
    setDietary(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleCuisine = (key: keyof typeof cuisines) => {
    setCuisines(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-[#f9fbf9] flex flex-col items-center py-12 px-8 font-gochi text-[#2d2d2d]">
      
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold text-[#7eb3a3] mb-2">Foodle</h1>
        <p className="text-lg opacity-70 italic">Setup your profile</p>
      </div>

      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-[40px] border border-[#eeeeee] shadow-sm">
        
        {/* Unique ID */}
        <div className="space-y-3">
          <label className="text-sm font-bold uppercase tracking-widest text-[#aaaaaa] ml-2 !font-sans">Your Foodle ID</label>
          <input 
            type="text" 
            placeholder="FDL-XXXX"
            value={uniqueId}
            onChange={(e) => setUniqueId(e.target.value.toUpperCase())}
            className="w-full p-5 rounded-2xl bg-[#fcfcfc] border border-[#eeeeee] text-xl focus:outline-none focus:ring-2 focus:ring-[#7eb3a3]/20 transition-all !font-sans"
          />
        </div>

        {/* Dietary Section */}
        <div className="space-y-4">
          <label className="text-sm font-bold uppercase tracking-widest text-[#aaaaaa] ml-2 !font-sans">Dietary Needs</label>
          <div className="flex flex-wrap gap-2">
            {Object.entries(dietary).map(([key, value]) => (
              <button
                key={key}
                onClick={() => toggleDiet(key as keyof typeof dietary)}
                className={`px-4 py-2 rounded-full border text-[10px] font-bold !font-sans transition-all ${
                  value ? "bg-[#7eb3a3] border-[#7eb3a3] text-white" : "bg-white border-[#eeeeee] text-[#aaaaaa]"
                }`}
              >
                {key.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Cuisines Section */}
        <div className="space-y-4">
          <label className="text-sm font-bold uppercase tracking-widest text-[#aaaaaa] ml-2 !font-sans">I'm usually craving...</label>
          <div className="flex flex-wrap gap-2">
            {Object.entries(cuisines).map(([key, value]) => (
              <button
                key={key}
                onClick={() => toggleCuisine(key as keyof typeof cuisines)}
                className={`px-5 py-3 rounded-2xl border text-sm font-bold !font-sans transition-all ${
                  value ? "bg-[#2d2d2d] border-[#2d2d2d] text-white shadow-md" : "bg-[#fcfcfc] border-[#eeeeee] text-[#888888]"
                }`}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <button 
          onClick={() => router.push("/customer/home")}
          className="w-full py-5 bg-[#7eb3a3] text-white rounded-2xl text-xl font-bold shadow-lg hover:bg-[#6a9e8f] active:scale-95 transition-all mt-4"
        >
          Start Eating
        </button>

      </div>
    </div>
  );
}