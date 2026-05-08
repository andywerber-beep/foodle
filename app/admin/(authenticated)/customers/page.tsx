"use client";

import React, { useState } from 'react';

/**
 * Foodle Admin - Customer Control (v6.2.1)
 * STABLE BUILD: Whitespace Error Fixed, Forced White Text Logic Applied
 */

interface Customer {
  id: string;
  name: string;
  employer: string;
  bikBalance: number;
  totalSpent: number;
  status: 'ACTIVE' | 'KILLED';
  nfcId: string;
  engagement: 'Low' | 'High' | 'Nudge Sent';
}

const CustomerControl: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([
    { id: "C-101", name: "Alex Thompson", employer: "Global Logistics Ltd", bikBalance: 45.50, totalSpent: 54.50, status: 'ACTIVE', nfcId: "NFC-882-01", engagement: 'High' },
    { id: "C-102", name: "Sarah Jenkins", employer: "Global Logistics Ltd", bikBalance: 12.00, totalSpent: 88.00, status: 'ACTIVE', nfcId: "NFC-882-02", engagement: 'Nudge Sent' },
    { id: "C-103", name: "Michael Chen", employer: "TechFlow Systems", bikBalance: 0.00, totalSpent: 100.00, status: 'KILLED', nfcId: "NFC-441-09", engagement: 'Low' },
    { id: "C-104", name: "Emma Radcliffe", employer: "TechFlow Systems", bikBalance: 72.30, totalSpent: 27.70, status: 'ACTIVE', nfcId: "NFC-441-10", engagement: 'High' },
    { id: "C-105", name: "James Miller", employer: "Global Logistics Ltd", bikBalance: 15.00, totalSpent: 85.00, status: 'ACTIVE', nfcId: "NFC-882-03", engagement: 'High' },
    { id: "C-106", name: "Olivia Wilde", employer: "TechFlow Systems", bikBalance: 90.00, totalSpent: 10.00, status: 'ACTIVE', nfcId: "NFC-441-11", engagement: 'Low' }
  ]);

  const toggleKillSwitch = (id: string) => {
    setCustomers(prev => prev.map(c => {
      if (c.id === id) return { ...c, status: c.status === 'ACTIVE' ? 'KILLED' : 'ACTIVE' };
      return c;
    }));
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      <div className="mb-6 shrink-0 bg-white p-8 rounded-[2rem] border-2 border-slate-200 shadow-sm flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-[900] text-slate-900 uppercase tracking-tighter italic leading-none">Customer Control</h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2">UK Network Security Hub</p>
        </div>
        <div className="flex items-center gap-8">
            <div className="text-right border-r-2 border-slate-100 pr-8">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">In-Flight Taps/Hr</p>
                <div className="flex items-center gap-2 justify-end">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                    <p className="text-xl font-mono font-black text-slate-900">1,042</p>
                </div>
            </div>
            <input type="text" placeholder="Search NFC License Plate..." className="px-6 py-3 rounded-xl border-2 border-slate-100 text-sm font-bold w-64 focus:border-slate-900 outline-none" />
        </div>
      </div>

      <div className="flex-1 min-h-0 bg-white rounded-[2.5rem] border-2 border-slate-200 shadow-2xl overflow-hidden flex flex-col">
        <div className="overflow-y-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-30 bg-slate-900 text-white">
              <tr className="uppercase text-[10px] tracking-[0.2em] font-black">
                <th className="p-6 border-r border-slate-800">Employee & Venue-ID</th>
                <th className="p-6 text-center border-r border-slate-800">Engagement</th>
                <th className="p-6 text-center border-r border-slate-800">Available BIK</th>
                <th className="p-6 text-center border-r border-slate-800">Annual P11D</th>
                <th className="p-6 text-right">Security Toggle</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-slate-50">{customers.map((customer) => (
                <tr key={customer.id} className={`transition-all ${customer.status === 'KILLED' ? 'bg-red-50/50' : 'hover:bg-slate-50'}`}>
                  <td className="p-6">
                    <p className="font-[900] text-slate-900 text-lg uppercase leading-none tracking-tight">{customer.name}</p>
                    <p className="text-[10px] font-mono font-black text-slate-400 mt-2 tracking-widest uppercase">{customer.nfcId}</p>
                  </td>
                  <td className="p-6 text-center">
                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.15em] ${
                        customer.engagement === 'High' ? 'bg-emerald-100 text-emerald-700' :
                        customer.engagement === 'Nudge Sent' ? 'bg-blue-100 text-blue-700 animate-pulse' :
                        'bg-slate-100 text-slate-400'
                    }`}>{customer.engagement}</span>
                  </td>
                  <td className="p-6 text-center">
                    <p className="font-mono font-black text-xl text-slate-900">£{customer.bikBalance.toFixed(2)}</p>
                  </td>
                  <td className="p-6 text-center">
                    <div className="inline-block bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
                        <p className="font-mono font-black text-lg text-slate-900">£{customer.totalSpent.toFixed(2)}</p>
                    </div>
                  </td>
                  <td className="p-6 text-right">
                    <button 
                      onClick={() => toggleKillSwitch(customer.id)}
                      className={`px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl transition-all active:scale-95 ${
                        customer.status === 'ACTIVE' 
                          ? 'bg-slate-900 hover:bg-black border-b-4 border-slate-700' 
                          : 'bg-red-600 hover:bg-red-700 border-b-4 border-red-800'
                      }`}
                      style={{ color: '#ffffff' }}
                    >{customer.status === 'ACTIVE' ? 'ACTIVE | Kill Access' : 'KILLED | Re-Activate'}</button>
                  </td>
                </tr>
              ))}<tr className="h-24"></tr></tbody>
          </table>
        </div>
      </div>

      <div className="shrink-0 flex justify-between items-center py-8 px-4">
        <div className="flex items-center gap-4">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">UK Network Live</p>
        </div>
        <div className="flex gap-4">
            <button className="bg-slate-100 text-slate-600 px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all border-b-2 border-slate-200">
                Bulk Engagement
            </button>
            <button className="bg-[#7eb3a3] text-white px-10 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-2xl hover:bg-[#68998b] transition-all border-b-4 border-[#5a877a]">
                Export Master P11D Data
            </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerControl;