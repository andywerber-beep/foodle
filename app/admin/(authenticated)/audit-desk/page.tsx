"use client";

import React, { useEffect, useState } from 'react';
import { supabase } from "@/lib/supabase";

interface Venue {
  id: string;
  name: string;
  status: string;
  email: string;
  compliance_notes: string | null;
}

export default function AuditDeskPage() {
  const [pending, setPending] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewingDocs, setViewingDocs] = useState<{ id: string | null; hygiene: string | null; insurance: string | null; venue: Venue } | null>(null);
  const [rejectingVenue, setRejectingVenue] = useState<Venue | null>(null);
  const [rejectionNote, setRejectionNote] = useState("");
  const [activeDocKey, setActiveDocKey] = useState<string | null>(null);

  const fetchVenues = async () => {
    setLoading(true);
    // Fetch venues awaiting review
    const { data, error } = await supabase
      .from('venues')
      .select('id, name, status, email, compliance_notes')
      .in('status', ['under_review', 'compliance_pending']);
    if (!error) setPending(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchVenues(); }, []);

  const handleFinalApprove = async (id: string) => {
    // Updates status to 'approved' in Supabase
    const { error } = await supabase
      .from('venues')
      .update({ status: 'approved' })
      .eq('id', id);

    if (error) {
      alert(`Approval failed: ${error.message}`);
    } else {
      setPending(prev => prev.filter(v => v.id !== id));
      setViewingDocs(null);
      alert("Partner Approved Successfully");
    }
  };

  const handleFlagDocument = async () => {
    if (!rejectingVenue || !rejectionNote.trim()) return;
    const timestamp = new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    const docLabel = activeDocKey ? activeDocKey.toUpperCase() : "GENERAL";
    const newEntry = `[${timestamp}] ${docLabel}: ${rejectionNote}`;
    const updatedNotes = rejectingVenue.compliance_notes ? `${rejectingVenue.compliance_notes}\n\n${newEntry}` : newEntry;

    const { error } = await supabase
      .from('venues')
      .update({ status: 'compliance_pending', compliance_notes: updatedNotes })
      .eq('id', rejectingVenue.id);

    if (!error) {
      setPending(prev => prev.map(v => v.id === rejectingVenue.id ? { ...v, status: 'compliance_pending', compliance_notes: updatedNotes } : v));
      setRejectingVenue(null);
      setActiveDocKey(null);
      setRejectionNote("");
    }
  };

  const handleViewDocs = async (venue: Venue) => {
    setLoading(true);
    
    // Corrected to look in 'venue-documents'
    const { data: files, error } = await supabase.storage
      .from('venue-documents')
      .list('', { limit: 100 });

    if (error || !files) {
      alert("Error accessing venue-documents storage.");
      setLoading(false);
      return;
    }

    // Filter files manually for this specific venue ID
    const venueFiles = files.filter(f => f.name.includes(venue.id));

    if (venueFiles.length === 0) {
      alert("No documents found in venue-documents for this partner.");
      setLoading(false);
      return;
    }

    const findUrl = (type: string) => {
      // Find the most recent file matching the type
      const match = venueFiles.find(f => f.name.toLowerCase().includes(`_${type}_`));
      if (!match) return null;
      return supabase.storage.from('venue-documents').getPublicUrl(match.name).data.publicUrl;
    };

    setViewingDocs({
      id: findUrl('id'),
      hygiene: findUrl('hygiene'),
      insurance: findUrl('insurance'),
      venue: venue
    });
    setLoading(false);
  };

  return (
    <div className="space-y-8 font-sans p-8 bg-[#fcfcfc] min-h-screen text-slate-900">
      <header className="border-b-4 border-slate-900 pb-6">
          <h2 className="text-4xl font-[1000] italic tracking-tighter uppercase text-slate-900">Audit Desk</h2>
          <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em]">Internal Compliance Management</p>
      </header>

      {/* DOCUMENT VIEWER */}
      {viewingDocs && (
        <div className="fixed inset-0 bg-white z-[100] p-12 flex flex-col items-center overflow-y-auto">
          <div className="w-full max-w-7xl flex justify-between items-center mb-10">
            <h3 className="font-[1000] text-3xl uppercase italic tracking-tighter text-slate-900">
              Reviewing: {viewingDocs.venue.name}
            </h3>
            <button onClick={() => setViewingDocs(null)} className="bg-white border-2 border-slate-200 text-slate-900 px-10 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-50 transition-all shadow-sm">
              Close Viewer
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-7xl">
            {['id', 'hygiene', 'insurance'].map((key) => (
              <div key={key} className="space-y-4 text-center">
                <p className="font-black text-[10px] uppercase tracking-widest text-slate-400">{key.toUpperCase()} DOCUMENT</p>
                <div className="relative aspect-[3/4] rounded-[40px] bg-slate-50 border-2 border-slate-100 flex items-center justify-center overflow-hidden group shadow-inner">
                  {(viewingDocs as any)[key] ? (
                    <img src={(viewingDocs as any)[key]} className="w-full h-full object-contain" alt={key} />
                  ) : (
                    <div className="p-10 text-slate-300 font-black uppercase text-[9px] tracking-widest leading-relaxed">
                      No {key} Image Found
                    </div>
                  )}
                  <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6">
                    <button onClick={() => {setActiveDocKey(key); setRejectingVenue(viewingDocs.venue);}} className="bg-red-600 text-white px-6 py-3 rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl">
                      Flag Issue
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 w-full max-w-md">
             <button onClick={() => handleFinalApprove(viewingDocs.venue.id)} className="w-full bg-[#7eb3a3] text-white py-8 rounded-[35px] font-[1000] uppercase tracking-[0.3em] shadow-xl hover:scale-[1.02] transition-transform">
               Approve Partner
             </button>
          </div>
        </div>
      )}

      {/* REJECTION MODAL */}
      {rejectingVenue && (
        <div className="fixed inset-0 bg-slate-900/80 z-[110] flex items-center justify-center p-6 backdrop-blur-md">
          <div className="bg-white rounded-[40px] w-full max-w-xl p-12 space-y-6 shadow-2xl">
            <h3 className="text-2xl font-black uppercase tracking-tighter italic text-slate-900">Flag Document</h3>
            <textarea 
              className="w-full h-40 bg-slate-100 rounded-3xl p-6 outline-none border-2 border-transparent focus:border-[#7eb3a3] font-bold text-sm" 
              placeholder="Rejection reason..."
              value={rejectionNote}
              onChange={(e) => setRejectionNote(e.target.value)}
            />
            <div className="flex gap-4">
              <button onClick={() => {setRejectingVenue(null); setActiveDocKey(null);}} className="flex-1 font-black uppercase text-[10px] text-slate-400">Cancel</button>
              <button onClick={handleFlagDocument} className="flex-[2] bg-red-600 text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-widest">Submit Flag</button>
            </div>
          </div>
        </div>
      )}

      {/* VENUE LIST */}
      <div className="grid gap-4">
        {loading && !viewingDocs ? (
          <div className="p-20 text-center font-black uppercase italic text-slate-300 tracking-widest animate-pulse">Scanning Documents...</div>
        ) : pending.length === 0 ? (
          <div className="bg-white p-20 rounded-[50px] border-2 border-dashed border-slate-200 text-center text-slate-300 font-black uppercase italic tracking-widest">No Pending Audits</div>
        ) : (
          pending.map((venue) => (
            <div key={venue.id} className="bg-white p-8 rounded-[40px] border border-slate-100 flex justify-between items-center shadow-sm">
              <div className="text-left">
                <h4 className="font-black text-2xl uppercase italic tracking-tighter text-slate-900">{venue.name}</h4>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{venue.email}</p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => handleViewDocs(venue)} className="bg-white border-2 border-slate-200 text-slate-900 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-sm">Review Docs</button>
                <button onClick={() => handleFinalApprove(venue.id)} className="bg-[#7eb3a3] text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-[#7eb3a3]/20">Approve</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}