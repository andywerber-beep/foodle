"use client";

import React, { useState, useEffect } from 'react';

export default function Home() {
  const [balance, setBalance] = useState(100.00);

  // Load balance from the vault on startup
  useEffect(() => {
    const savedBalance = localStorage.getItem('menub_bik_balance');
    if (savedBalance) setBalance(parseFloat(savedBalance));
  }, []);

  // Handle the NFC Tap transaction
  const handleTap = (amount: number) => {
    if (balance >= amount) {
      const newBalance = balance - amount;
      setBalance(newBalance);
      localStorage.setItem('menub_bik_balance', newBalance.toString());
      alert(`NFC HANDSHAKE SUCCESS: £${amount.toFixed(2)} deducted from BIK balance.`);
    } else {
      alert("Insufficient funds.");
    }
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      <div className="animate-in slide-in-from-bottom-4 duration-500">
          
          {/* Balance Card */}
          <div className="bg-slate-900 rounded-[2.5rem] p-8 shadow-xl mb-8 border-b-4 border-slate-800 text-white">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-2 text-[#7eb3a3]">Available BIK</p>
              <h2 className="text-5xl font-black tracking-tighter italic">£{balance.toFixed(2)}</h2>
          </div>

          {/* Current Offer/Payment Area */}
          <div className="bg-white rounded-[2rem] p-6 border-2 border-slate-200 shadow-sm">
              <h3 className="text-xl font-black uppercase italic">The Corner Bistro</h3>
              <p className="text-[10px] font-bold text-orange-600 uppercase mb-4 tracking-widest text-center">Active Offer: Free Soda</p>
              <div className="bg-slate-50 p-4 rounded-xl my-4 flex justify-between items-center border border-slate-100">
                  <span className="font-bold text-slate-600">Lunch Special</span>
                  <span className="font-black text-lg">£12.00</span>
              </div>
              <button 
                  onClick={() => handleTap(12.00)}
                  className="w-full bg-slate-900 py-6 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl hover:brightness-110 active:scale-95 transition-all"
                  style={{ color: '#7eb3a3' }}
              >
                  Tap to Pay
              </button>
          </div>
      </div>
    </div>
  );
}