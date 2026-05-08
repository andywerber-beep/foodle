"use client";

import React from "react";

export default function OffersPage() {
  // MOCK OFFERS DATA
  const activeOffers = [
    { 
      id: 1, 
      venue: "Malt Cafe", 
      deal: "Free Pastry with any Large Coffee", 
      expiry: "Ends at 14:30",
      img: "☕🥐",
      color: "bg-amber-50" 
    },
    { 
      id: 2, 
      venue: "Perch on the Pier", 
      deal: "10% off any Seafood Special", 
      expiry: "Ends Today",
      img: "🐟🌊",
      color: "bg-blue-50"
    },
    { 
      id: 3, 
      venue: "Jonny's", 
      deal: "Double Loyalty Points on Burger Meals", 
      expiry: "Ends Friday",
      img: "🍔🍟",
      color: "bg-orange-50"
    },
  ];

  return (
    <div className="pt-8 px-6 pb-32 flex flex-col gap-8">
      
      {/* 1. HEADER */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-[900] text-gray-900 tracking-tighter italic uppercase">
          Exclusive <span className="text-yellow-500">Offers</span>
        </h1>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
          Partner Perks for Andy
        </p>
      </div>

      {/* 2. VOUCHER LIST */}
      <div className="flex flex-col gap-6">
        {activeOffers.map((offer) => (
          <div 
            key={offer.id} 
            className="relative group overflow-hidden bg-white rounded-[32px] border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.04)] active:scale-[0.98] transition-transform"
          >
            {/* The "Gold Pin" Indicator */}
            <div className="absolute top-0 left-0 w-1.5 h-full bg-yellow-400" />

            <div className="p-6 flex items-center gap-5">
              {/* Visual Icon */}
              <div className={`w-20 h-20 ${offer.color} rounded-[24px] flex items-center justify-center text-4xl shadow-inner`}>
                {offer.img}
              </div>

              {/* Offer Details */}
              <div className="flex-1 flex flex-col gap-1">
                <span className="text-[10px] font-[900] uppercase tracking-widest text-yellow-600">
                  {offer.venue}
                </span>
                <h3 className="text-lg font-bold text-gray-900 leading-tight tracking-tight">
                  {offer.deal}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[9px] font-black uppercase tracking-tighter text-gray-400">
                    {offer.expiry}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Bar: "NFC READY" Hint */}
            <div className="bg-gray-50/50 px-6 py-3 border-t border-gray-50 flex justify-between items-center">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-300">
                Automatic Redemption
              </span>
              <span className="text-[10px] font-bold text-[#7eb3a3]">
                Just Tap to Pay 💳
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* 3. PARTNER PROMISE */}
      <p className="text-center text-[9px] text-gray-400 px-10 italic leading-relaxed">
        Offers are applied automatically when you use your Foodle card at these Worthing venues.
      </p>

    </div>
  );
}