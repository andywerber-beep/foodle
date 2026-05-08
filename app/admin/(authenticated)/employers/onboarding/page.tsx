"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function SalesOnboardingPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const DAYS_IN_MONTH = 22;

  const [form, setForm] = useState({
    name: '',
    address: '',
    town: '',
    postcode: '',
    contactName: '',
    phone: '',
    seats: 0,
    seatFee: 0,
    bik: 0,
    deposit: 0
  });

  // REAL-TIME COMPUTED TRUTH
  useEffect(() => {
    const calculatedDeposit = Number(form.seats) * Number(form.bik) * DAYS_IN_MONTH;
    setForm(prev => ({ ...prev, deposit: calculatedDeposit }));
  }, [form.seats, form.bik]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { error } = await supabase.from('employers').insert([{ 
      company_name: form.name, 
      address: form.address,
      town: form.town,
      postcode: form.postcode, 
      contact_name: form.contactName, 
      contact_phone: form.phone,
      seat_count: Number(form.seats), 
      monthly_seat_fee: Number(form.seatFee),
      daily_bik_cap: Number(form.bik), 
      total_monthly_deposit: Number(form.deposit)
    }]);

    if (!error) {
      setSuccess(true);
      setTimeout(() => {
        setForm({
          name: '', address: '', town: '', postcode: '', 
          contactName: '', phone: '', seats: 0, seatFee: 0, bik: 0, deposit: 0
        });
        setSuccess(false);
        setIsSubmitting(false);
      }, 3000);
    } else {
      alert("Error saving account: " + error.message);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto">
        
        <div className="flex justify-between items-center mb-12 border-b-2 border-slate-900 pb-6">
          <div className="text-left">
            <h1 className="text-4xl font-[900] tracking-tighter uppercase italic leading-none">New Employer Signup</h1>
            <p className="text-sm font-bold text-slate-500 uppercase mt-2 tracking-widest text-left">Sales Terminal v6.2.1 • Computed Ledger Entry</p>
          </div>
          <div className="text-right">
            <div className="flex items-center justify-end gap-2 text-emerald-500 mb-1">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-right">System Secure</span>
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase italic text-right text-nowrap">Locked to Ireland Vault</p>
          </div>
        </div>

        {success ? (
          <div className="bg-emerald-500 text-white p-12 rounded-[40px] text-center shadow-2xl">
            <h2 className="text-4xl font-[900] uppercase italic tracking-tighter mb-4">Account Created</h2>
            <p className="font-bold text-emerald-100 uppercase tracking-widest">Master Ledger Updated Successfully</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8 text-left">
            
            <div className="bg-white p-10 rounded-[40px] border-2 border-slate-200 shadow-xl space-y-6">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-[#7eb3a3] mb-6 text-left">Section 01: Company Identity</h3>
              <div className="grid grid-cols-2 gap-6 text-left">
                <div className="col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block ml-2 text-left">Legal Company Name</label>
                  <input required className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-black text-slate-900" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                </div>
                <div className="col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block ml-2 text-left">Registered Address</label>
                  <input required className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block ml-2 text-left">Town/City</label>
                  <input required className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold" value={form.town} onChange={e => setForm({...form, town: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block ml-2 text-left">Postcode</label>
                  <input required className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-black uppercase" value={form.postcode} onChange={e => setForm({...form, postcode: e.target.value})} />
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[40px] border-2 border-slate-200 shadow-xl space-y-6">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-[#7eb3a3] mb-6 text-left">Section 02: Primary Contact</h3>
              <div className="grid grid-cols-2 gap-6 text-left">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block ml-2 text-left">Full Name</label>
                  <input required className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold" value={form.contactName} onChange={e => setForm({...form, contactName: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block ml-2 text-left">Telephone Number</label>
                  <input required type="tel" className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[40px] border-2 border-slate-200 shadow-xl space-y-8">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-[#7eb3a3] mb-6 text-left">Section 03: Contractual Terms</h3>
              <div className="grid grid-cols-3 gap-6 text-left">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block ml-2 text-left italic">Active Seats</label>
                  <input required type="number" className="w-full p-6 bg-slate-50 border-2 border-slate-200 rounded-[24px] font-black text-2xl text-center" value={form.seats || ""} onChange={e => setForm({...form, seats: parseInt(e.target.value) || 0})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-[#7eb3a3] uppercase mb-2 block ml-2 text-left italic">Daily BIK Cap (£)</label>
                  <input required type="number" step="0.01" className="w-full p-6 bg-emerald-50 border-2 border-[#7eb3a3] rounded-[24px] font-black text-2xl text-center text-emerald-700" value={form.bik || ""} onChange={e => setForm({...form, bik: parseFloat(e.target.value) || 0})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block ml-2 text-left italic text-nowrap">Monthly Fee (£)</label>
                  <input required type="number" step="0.01" className="w-full p-6 bg-slate-50 border-2 border-slate-200 rounded-[24px] font-black text-2xl text-center" value={form.seatFee || ""} onChange={e => setForm({...form, seatFee: parseFloat(e.target.value) || 0})} />
                </div>
              </div>

              <div className="bg-slate-900 p-10 rounded-[32px] flex justify-between items-center border-b-8 border-[#7eb3a3] text-left">
                <div>
                  <label className="text-[11px] font-black text-[#7eb3a3] uppercase mb-1 block tracking-[0.2em] italic text-left">Computed Monthly Deposit Required</label>
                  <span className="text-white text-5xl font-mono font-black italic text-left">£{form.deposit.toLocaleString()}</span>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Standard 22-Day Billing Cycle</p>
                  <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest text-right italic">Full Pre-Payment Verified</p>
                </div>
              </div>
            </div>

            <div className="flex gap-6 pb-20">
              <button 
                type="submit" 
                disabled={isSubmitting || form.deposit === 0}
                className="flex-grow bg-[#7eb3a3] text-white py-8 rounded-[30px] font-[900] uppercase tracking-[0.2em] text-sm shadow-2xl border-b-8 border-[#5d8a7d] active:translate-y-1 active:border-b-0 transition-all disabled:opacity-50"
              >
                {isSubmitting ? "Syncing..." : "Confirm & Commit Account"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}