"use client";

import React, { useEffect, useState } from 'react';
import { supabase } from "@/lib/supabase";

interface Venue {
  id: string;
  name: string;
  status: string;
  town: string;
  postcode: string;
  cusine_type: string;
  email: string;
  tel_number: string;
}

export default function VenuesPage() {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVenues = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('venues').select('*').in('status', ['approved', 'active']);
      if (!error) setVenues(data || []);
      setLoading(false);
    };
    fetchVenues();
  }, []);

  return (
    <div className="space-y-8 font-sans p-4">
      <header className="flex justify-between items-end border-b-2 border-slate-900 pb-6">
        <div>
          <h2 className="text-3xl font-black italic tracking-tighter text-slate-900 uppercase">Partner Venues</h2>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-tight">Verified Network</p>
        </div>
        <div className="bg-slate-900 text-white px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest">{venues.length} Total</div>
      </header>

      <div className="grid gap-4">
        {loading ? ( <div className="p-20 text-center font-black text-slate-300 uppercase italic">Loading...</div> ) : venues.length === 0 ? (
          <div className="bg-white p-16 rounded-[40px] border-2 border-dashed border-slate-200 text-center"><p className="text-slate-300 font-black uppercase text-sm italic tracking-widest">No Verified Partners</p></div>
        ) : (
          <div className="overflow-hidden bg-white rounded-[40px] border-2 border-slate-100 shadow-sm">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b-2 border-slate-100">
                  <th className="p-6 font-black uppercase text-[10px] tracking-widest text-slate-400 text-left">Venue</th>
                  <th className="p-6 font-black uppercase text-[10px] tracking-widest text-slate-400 text-left">Contact</th>
                  <th className="p-6 font-black uppercase text-[10px] tracking-widest text-slate-400 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {venues.map((venue) => (
                  <tr key={venue.id} className="border-b border-slate-50">
                    <td className="p-6 text-left">
                      <p className="font-black text-slate-900 uppercase italic tracking-tighter text-lg">{venue.name}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{venue.cusine_type || 'General'}</p>
                    </td>
                    <td className="p-6 text-left">
                      <p className="text-[11px] font-bold text-slate-900 uppercase">{venue.email}</p>
                      <p className="text-[10px] font-medium text-slate-400">{venue.town}, {venue.postcode}</p>
                    </td>
                    <td className="p-6 text-left">
                       <span className="text-emerald-600 font-black text-[9px] uppercase tracking-widest border-2 border-emerald-100 px-4 py-2 rounded-xl">{venue.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}