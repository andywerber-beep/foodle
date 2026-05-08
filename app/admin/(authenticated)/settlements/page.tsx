"use client";

import React, { useState } from 'react';

/**
 * Foodle Director Vault - The Matrix (v6.2.1)
 * Feature: Two-Way Axis Lock (Frozen Rows & Columns)
 * Logic: 10% Clawback + £10k Starting Capital
 */

export default function SettlementsPage() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const startingCapital = 10000.00;

  // Monthly Matrix Data (Pilot & Growth Phases)
  const [matrix] = useState([
    { label: "Employer Allocation (BIK)", data: [10000, 10000, 10000, 10000, 10000, 10000, 25000, 25000, 25000, 25000, 25000, 25000] },
    { label: "Actual NFC Tap Volume", data: [9000, 8950, 9100, 9000, 9000, 9000, 22500, 22500, 22500, 22500, 22500, 22500] },
    { label: "10% Use-It-Or-Lose-It", data: [1000, 1050, 900, 1000, 1000, 1000, 2500, 2500, 2500, 2500, 2500, 2500] },
    { label: "7.5% Partner Commission", color: "text-[#7eb3a3]", data: [675, 671, 682, 675, 675, 675, 1687, 1687, 1687, 1687, 1687, 1687] },
    { label: "B2B Seat Fees (£5.00)", color: "text-[#7eb3a3]", data: [500, 500, 500, 500, 500, 500, 1250, 1250, 1250, 1250, 1250, 1250] },
    { label: "Stripe/Merchant Leaks", color: "text-red-400", data: [216, 214, 218, 216, 216, 216, 540, 540, 540, 540, 540, 540] },
    { label: "Sage & SaaS Overheads", color: "text-red-400", data: [150, 150, 150, 150, 150, 150, 300, 300, 300, 300, 300, 300] }
  ]);

  const getMonthlyNet = (idx: number) => {
    // Logic: (Commission + Seats) - (Stripe + Sage)
    return (matrix[3].data[idx] + matrix[4].data[idx]) - (matrix[5].data[idx] + matrix[6].data[idx]);
  };

  const totalYTDProfit = months.reduce((acc, _, idx) => acc + getMonthlyNet(idx), 0);

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] font-sans">
      
      {/* 1. TOP HEADER (TOTALS) */}
      <div className="p-6 bg-slate-900 text-white shrink-0 flex justify-between items-center border-b-4 border-[#7eb3a3]">
        <h1 className="text-2xl font-[900] italic uppercase tracking-tighter text-[#7eb3a3]">Director Financial Vault</h1>
        <div className="text-right">
          <p className="text-[10px] font-black text-slate-500 uppercase">Total Realized Profit (YTD)</p>
          <p className="text-3xl font-mono font-black">£{totalYTDProfit.toLocaleString()}</p>
        </div>
      </div>

      {/* 2. THE TWO-WAY LOCKED MATRIX */}
      <div className="flex-grow overflow-auto bg-slate-50 relative">
        <table className="w-full border-separate border-spacing-0">
          <thead>
            <tr className="z-40">
              {/* THE JUNCTION: Frozen top & left */}
              <th className="sticky top-0 left-0 z-50 bg-slate-100 p-5 text-[10px] font-black uppercase text-slate-500 border-r-2 border-b-2 border-slate-200 text-left min-w-[220px]">
                Account Ledger
              </th>
              {/* THE TOP LOCK: Frozen vertically */}
              {months.map((m, i) => (
                <th key={m} className="sticky top-0 z-30 bg-slate-100 p-5 text-[10px] font-black uppercase text-slate-900 border-b-2 border-r border-slate-200 text-center min-w-[140px]">
                  {m} '26
                </th>
              ))}
              <th className="sticky top-0 right-0 z-30 bg-slate-900 p-5 text-[10px] font-black uppercase text-[#7eb3a3] border-b-2 border-slate-700 text-center min-w-[140px]">
                YTD Total
              </th>
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-white transition-colors">
                {/* THE SIDE LOCK: Frozen horizontally */}
                <td className="sticky left-0 z-20 bg-white p-5 font-black text-slate-800 text-[10px] uppercase border-r-2 border-b border-slate-100 shadow-[2px_0_5px_rgba(0,0,0,0.05)]">
                  {row.label}
                </td>
                {row.data.map((val, cIdx) => (
                  <td key={cIdx} className={`p-5 font-mono text-sm text-center border-b border-r border-slate-50 ${row.color || 'text-slate-900'}`}>
                    £{val.toLocaleString()}
                  </td>
                ))}
                <td className="sticky right-0 z-20 bg-slate-50 p-5 font-mono font-black text-sm text-center border-b border-slate-100">
                  £{row.data.reduce((a, b) => a + b, 0).toLocaleString()}
                </td>
              </tr>
            ))}
            {/* FINAL NET ROW */}
            <tr className="z-10">
              <td className="sticky left-0 z-20 bg-slate-900 p-6 font-black text-[#7eb3a3] text-[10px] uppercase italic border-r-2 border-slate-700">
                Operating Net Profit
              </td>
              {months.map((_, i) => (
                <td key={i} className="p-6 font-mono font-black text-lg text-center bg-slate-900 text-[#7eb3a3] border-r border-slate-800">
                  £{getMonthlyNet(i).toLocaleString()}
                </td>
              ))}
              <td className="sticky right-0 z-20 bg-[#7eb3a3] p-6 font-mono font-black text-xl text-center text-slate-900">
                £{totalYTDProfit.toLocaleString()}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 3. FIXED TREASURY RAIL */}
      <div className="p-6 px-10 bg-white border-t-4 border-slate-200 shadow-[0_-10px_30px_rgba(0,0,0,0.1)] shrink-0 z-50">
        <div className="flex justify-between items-center max-w-[1600px] mx-auto">
          <div className="flex gap-12">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Base Platform Capital</p>
              <p className="text-xl font-mono font-black text-slate-900">£{startingCapital.toLocaleString()}</p>
            </div>
            <div className="border-l-2 border-slate-100 pl-12">
              <p className="text-[10px] font-black text-[#7eb3a3] uppercase tracking-widest">Net Cash Movement</p>
              <p className="text-xl font-mono font-black text-slate-900">+ £{totalYTDProfit.toLocaleString()}</p>
            </div>
          </div>
          <div className="bg-slate-900 p-4 px-10 rounded-2xl border-b-4 border-[#7eb3a3]">
            <p className="text-[10px] font-black text-slate-400 uppercase text-center mb-1">Live Cash-on-Hand</p>
            <p className="text-3xl font-mono font-black text-white">£{(startingCapital + totalYTDProfit).toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
          </div>
        </div>
      </div>
    </div>
  );
}