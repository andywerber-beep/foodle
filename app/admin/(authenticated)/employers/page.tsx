"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

interface Employer {
  id: string;
  name: string;
  address: string;
  town: string;
  postcode: string;
  contactName: string;
  phone: string;
  seats: number;
  monthlyFee: number; 
  seatFee: number;
  bikCap: number;
  deposit: number;
  status: "Active" | "Pending Payment";
}

export default function EmployersPage() {
  const [employers, setEmployers] = useState<Employer[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<any>(null);

  const DAYS_IN_MONTH = 22;

  const fetchEmployers = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('employers').select('*');

    if (!error && data) {
      const formatted: Employer[] = data.map((emp: any) => ({
        id: emp.id.toString(),
        name: emp.company_name,
        address: emp.address || "",
        town: emp.town || "",
        postcode: emp.postcode || "",
        contactName: emp.contact_name || "",
        phone: emp.contact_phone || "",
        seats: Number(emp.seat_count) || 0,
        seatFee: Number(emp.monthly_seat_fee) || 0,
        bikCap: Number(emp.daily_bik_cap) || 0,
        deposit: Number(emp.total_monthly_deposit) || 0,
        monthlyFee: (Number(emp.seat_count) || 0) * (Number(emp.monthly_seat_fee) || 0),
        status: "Active"
      }));
      setEmployers(formatted);
    }
    setLoading(false);
  };

  useEffect(() => { fetchEmployers(); }, []);

  const handleEditChange = (field: string, value: any) => {
    const updatedForm = { ...editForm, [field]: value };
    if (field === 'seats' || field === 'bikCap') {
      updatedForm.deposit = Number(updatedForm.seats) * Number(updatedForm.bikCap) * DAYS_IN_MONTH;
    }
    setEditForm(updatedForm);
  };

  const startEdit = (emp: Employer) => {
    setEditingId(emp.id);
    setEditForm({ ...emp });
  };

  const saveEdit = async () => {
    const { error } = await supabase.from('employers').update({
      company_name: editForm.name,
      postcode: editForm.postcode,
      town: editForm.town,
      contact_name: editForm.contactName,
      contact_phone: editForm.phone,
      seat_count: Number(editForm.seats),
      monthly_seat_fee: Number(editForm.seatFee),
      daily_bik_cap: Number(editForm.bikCap),
      total_monthly_deposit: Number(editForm.deposit) 
    }).eq('id', editForm.id);

    if (!error) {
      setEditingId(null);
      fetchEmployers();
    } else { alert(error.message); }
  };

  const totalSeats = employers.reduce((acc, curr) => acc + curr.seats, 0);
  const totalMRR = employers.reduce((acc, curr) => acc + curr.monthlyFee, 0);
  const totalDeposits = employers.reduce((acc, curr) => acc + curr.deposit, 0);
  
  // Potential Revenue Logic: Subscription MRR + 7.5% of Deposits
  const potentialRevenue = totalMRR + (totalDeposits * 0.075);

  return (
    <div className="flex flex-col h-full space-y-6 max-w-[1600px] mx-auto pb-10 text-slate-900 font-sans p-4 text-left">
      
      <div className="flex justify-between items-center px-2">
        <div className="flex items-center gap-3 text-slate-400">
          <div className={`w-2 h-2 ${loading ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'} rounded-full shadow-lg`} />
          <span className="text-[10px] font-black uppercase tracking-widest text-left">
            {loading ? "Syncing Ireland Vault..." : "Vault Integrity: Verified"}
          </span>
        </div>
        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic text-right">Admin Console v6.2.1</div>
      </div>

      <div className="flex justify-between items-end border-b-2 border-slate-900 pb-6 px-2 text-left">
        <div className="text-left">
          <h1 className="text-4xl font-[900] tracking-tighter uppercase leading-none italic text-left">Employer Ledger</h1>
          <p className="text-sm font-bold text-slate-500 uppercase mt-1 tracking-tight italic text-left text-nowrap">Computed Financial Model (22-Day Standard)</p>
        </div>
        <Link 
          href="/admin/employers/onboarding" 
          className="bg-[#7eb3a3] text-white px-8 py-5 rounded-2xl font-[900] text-[13px] uppercase tracking-widest shadow-xl border-b-4 border-[#5d8a7d] active:translate-y-1 active:border-b-0 transition-all text-center no-underline inline-block"
        >
          + Launch Sales Terminal
        </Link>
      </div>

      <div className="bg-white rounded-[40px] border-2 border-slate-200 shadow-2xl overflow-hidden flex flex-col flex-grow">
        <div className="flex-grow overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1200px]">
            <thead className="bg-slate-900 text-white sticky top-0 z-10 text-left font-black uppercase tracking-widest text-[10px]">
              <tr className="border-b-4 border-[#7eb3a3]">
                <th className="p-6">Employer Profile</th>
                <th className="p-6 text-center">Seats</th>
                <th className="p-6 text-center">Fee</th>
                <th className="p-6 text-center text-[#7eb3a3]">MRR</th>
                <th className="p-6 text-center">Daily BIK</th>
                <th className="p-6 text-center">Monthly Deposit</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-slate-100 text-left">
              {employers.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50 transition-colors text-left">
                  {editingId === emp.id ? (
                    <>
                      <td className="p-6 space-y-2 text-left">
                        <input className="w-full p-2 border-2 border-slate-200 rounded font-black uppercase" value={editForm.name} onChange={e => handleEditChange('name', e.target.value)} />
                        <div className="flex gap-2">
                           <input placeholder="Contact" className="w-1/3 p-2 text-[12px] border-2 border-slate-100 rounded" value={editForm.contactName} onChange={e => handleEditChange('contactName', e.target.value)} />
                           <input placeholder="Phone" className="w-1/3 p-2 text-[12px] border-2 border-slate-100 rounded" value={editForm.phone} onChange={e => handleEditChange('phone', e.target.value)} />
                           <input placeholder="Town" className="w-1/3 p-2 text-[12px] border-2 border-slate-100 rounded" value={editForm.town} onChange={e => handleEditChange('town', e.target.value)} />
                        </div>
                      </td>
                      <td className="p-6 text-center"><input type="number" className="w-20 p-2 border-2 border-slate-200 rounded font-black text-center" value={editForm.seats} onChange={e => handleEditChange('seats', e.target.value)} /></td>
                      <td className="p-6 text-center"><input type="number" step="0.01" className="w-20 p-2 border-2 border-slate-200 rounded font-black text-center" value={editForm.seatFee} onChange={e => handleEditChange('seatFee', e.target.value)} /></td>
                      <td className="p-6 text-center font-black text-slate-300 italic text-[10px] uppercase">Auto</td>
                      <td className="p-6 text-center"><input type="number" step="0.01" className="w-24 p-2 border-2 border-[#7eb3a3] rounded font-black text-center text-emerald-600" value={editForm.bikCap} onChange={e => handleEditChange('bikCap', e.target.value)} /></td>
                      <td className="p-6 text-center font-mono font-black text-xl text-slate-900 italic">£{editForm.deposit.toLocaleString()}</td>
                      <td className="p-6 text-right space-x-2">
                        <button onClick={saveEdit} className="bg-emerald-600 text-white px-6 py-2 rounded-xl font-black uppercase text-[10px]">Save</button>
                        <button onClick={() => setEditingId(null)} className="text-slate-400 font-black uppercase text-[10px]">Exit</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="p-6 text-left">
                        <p className="font-black text-slate-900 text-lg uppercase italic tracking-tighter leading-none text-left">{emp.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-left">{emp.postcode} | {emp.town} | {emp.contactName}</p>
                      </td>
                      <td className="p-6 text-center font-mono font-black text-xl">{emp.seats.toLocaleString()}</td>
                      <td className="p-6 text-center font-mono font-black text-lg text-slate-400 italic">£{emp.seatFee.toFixed(2)}</td>
                      <td className="p-6 text-center font-mono font-black text-xl text-emerald-600 bg-emerald-50/20 italic">£{emp.monthlyFee.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                      <td className="p-6 text-center font-mono font-black text-lg">£{emp.bikCap.toFixed(2)}</td>
                      <td className="p-6 text-center font-mono font-black text-xl text-slate-900 italic">£{emp.deposit.toLocaleString()}</td>
                      <td className="p-6 text-right">
                        <button onClick={() => startEdit(emp)} className="text-[#7eb3a3] font-black uppercase text-[10px] tracking-widest hover:underline italic">Modify Row</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-slate-900 text-white border-t-8 border-[#7eb3a3] p-10 flex justify-between items-center text-left">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#7eb3a3] text-left">Monthly Subscription Revenue</p>
              <p className="text-4xl font-mono font-[900] text-left italic">£{totalMRR.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
            </div>
            <div className="text-center px-6 border-l border-slate-800">
              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-500 italic">Network Seats</p>
              <p className="text-3xl font-mono font-[900]">{totalSeats.toLocaleString()}</p>
            </div>
            <div className="text-center px-6 border-l border-slate-800">
              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#7eb3a3] italic">Food Vault Deposits</p>
              <p className="text-3xl font-mono font-[900] text-white italic">£{totalDeposits.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
            </div>
            <div className="text-right pl-6 border-l border-slate-800">
              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#7eb3a3] text-right">Potential Monthly Revenue</p>
              <p className="text-4xl font-mono font-[900] text-white text-right italic">£{potentialRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
            </div>
        </div>
      </div>
    </div>
  );
}