"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AppShell from "../components/AppShell";
import VenueDetailsForm from "../components/VenueDetailsForm";
import PendingAudit from "../components/PendingAudit";
import Storefront from "../components/Storefront";

export default function PartnerPage() {
  const [user, setUser] = useState<any>(null);
  const [venue, setVenue] = useState<any>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'initial' | 'signin' | 'join'>('initial');
  const [activeTab, setActiveTab] = useState<'storefront' | 'earnings' | 'profile'>('storefront');
  const [uploading, setUploading] = useState<string | null>(null);
  
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => { checkSession(); }, []);

  async function checkSession() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUser(user);
        const { data, error } = await supabase.from("venues").select("*").eq("id", user.id).single();
        if (!error && data) {
          setVenue(data);
          setStatus(data.status);
        }
      }
    } catch (err) { console.error(err); } finally { setLoading(false); }
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { alert(error.message); setLoading(false); } 
    else { checkSession(); }
  };

  const handleFileUpload = async (event: any, column: string) => {
    try {
      setUploading(column);
      const file = event.target.files[0];
      const fileExt = file.name.split('.').pop();
      const searchType = column.replace('_provided', ''); 
      const fileName = `${user.id}_${searchType}_.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('venue-documents')
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { error: updateError } = await supabase
        .from('venues')
        .update({ [column]: true })
        .eq('id', user.id);

      if (updateError) throw updateError;
      await checkSession();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setUploading(null);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FBFC] font-[family-name:var(--font-gochi)] text-4xl animate-pulse text-[#1A1F36]">
      MENUB
    </div>
  );

  // --- STAGE 0: FRONT DOOR ---
  if (!user && view === 'initial') {
    return (
      <AppShell subHeader="Partner Network">
        <div className="w-full flex flex-col gap-4 mt-8">
          <button onClick={() => setView('join')} className="w-full py-6 bg-[#86B3A0] text-[#1A1F36] rounded-[35px] text-xl font-black italic uppercase tracking-widest shadow-md active:scale-95 transition-all">
            Apply to Join
          </button>
          <button onClick={() => setView('signin')} className="w-full py-6 bg-white border-2 border-[#EBF5F3] text-[#1A1F36] rounded-[35px] text-xl font-black italic uppercase tracking-widest shadow-sm active:scale-95 transition-all">
            Partner Login
          </button>
        </div>
      </AppShell>
    );
  }

  // --- STAGE 1: SIGN IN ---
  if (!user && view === 'signin') {
    return (
      <AppShell subHeader="Verification Portal">
        <div className="w-full bg-white rounded-[40px] p-10 shadow-sm border border-[#EBF5F3]">
          <form onSubmit={handleSignIn} className="space-y-6">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full p-5 bg-[#F8FBFC] rounded-2xl text-lg font-[family-name:var(--font-gochi)] outline-none" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Password" 
                className="w-full p-5 bg-[#F8FBFC] rounded-2xl text-lg font-[family-name:var(--font-gochi)] outline-none" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)} 
                className="absolute right-6 top-6 text-[10px] font-black text-[#8E9AAF] uppercase tracking-widest italic"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <button className="w-full bg-[#86B3A0] text-[#1A1F36] py-5 rounded-[30px] font-black uppercase italic tracking-widest text-lg shadow-md mt-4">
              Secure Login
            </button>
          </form>
        </div>
        <button onClick={() => setView('initial')} className="mt-8 w-full text-center text-[11px] font-black text-[#1A1F36] uppercase tracking-[0.3em] italic">
          ← Return
        </button>
      </AppShell>
    );
  }

  // --- STAGE 1B: JOIN ---
  if (!user && view === 'join') {
    return (
      <AppShell subHeader="Apply to Join">
        <VenueDetailsForm />
        <button onClick={() => setView('initial')} className="mt-8 w-full text-center text-[11px] font-black text-[#1A1F36] uppercase tracking-[0.3em] italic">
          ← Return
        </button>
      </AppShell>
    );
  }

  // --- STAGE 2: COMPLIANCE VAULT ---
  const isMissingDocs = !venue?.id_provided || !venue?.hygiene_provided || !venue?.insurance_provided;
  
  if (status === "compliance_pending" || (status === "under_review" && isMissingDocs)) {
    const docs = [
      { id: 'id_provided', label: 'Photo ID Verification', column: 'id_provided' },
      { id: 'hygiene_provided', label: 'Food Hygiene Certificate', column: 'hygiene_provided' },
      { id: 'insurance_provided', label: 'Public Liability Insurance', column: 'insurance_provided' }
    ];
    return (
      <AppShell subHeader="Compliance Vault">
        <div className="w-full space-y-4">
          {docs.map((doc) => (
            <div key={doc.id} className="bg-white p-6 rounded-[35px] shadow-sm border border-[#EBF5F3] flex items-center justify-between">
              <div className="flex-1">
                <p className="text-[10px] text-[#8E9AAF] uppercase tracking-widest mb-1 font-black italic">{doc.label}</p>
                <p className={`text-[12px] uppercase italic font-black ${venue?.[doc.column] ? 'text-[#86B3A0]' : 'text-[#1A1F36]'}`}>
                  {venue?.[doc.column] ? 'Verified ✓' : 'Awaiting Capture'}
                </p>
              </div>
              <label className={`w-14 h-14 rounded-full flex items-center justify-center border-2 shadow-sm transition-all cursor-pointer active:scale-90 ${venue?.[doc.column] ? 'bg-[#86B3A0] border-[#86B3A0]' : 'bg-[#EBF5F3] border-[#86B3A0]'}`}>
                <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => handleFileUpload(e, doc.column)} disabled={!!uploading} />
                <span className="text-2xl">{uploading === doc.column ? '⏳' : '📸'}</span>
              </label>
            </div>
          ))}
          <button 
            disabled={isMissingDocs}
            onClick={() => supabase.from('venues').update({ status: 'under_review' }).eq('id', user.id).then(() => checkSession())}
            className="w-full py-6 bg-[#86B3A0] text-[#1A1F36] rounded-[35px] font-black uppercase italic tracking-widest text-sm shadow-md mt-4 disabled:opacity-50"
          >
            Submit for Audit
          </button>
        </div>
      </AppShell>
    );
  }

  // --- STAGE 3-5: AUDIT, APPROVED, ACTIVE ---
  switch (status) {
    case "under_review":
      return (
        <PendingAudit 
          isMissingDocs={isMissingDocs} 
          onUploadClick={() => setStatus('compliance_pending')} 
        />
      );

    case "approved":
      return (
        <AppShell subHeader="Application Approved">
          <div className="w-full bg-white rounded-[50px] p-12 shadow-sm border border-[#EBF5F3] text-center italic font-black">
            <h1 className="text-3xl text-[#1A1F36] mb-4 font-[family-name:var(--font-gochi)] not-italic">Welcome to Menub!</h1>
            <p className="text-sm text-[#8E9AAF] mb-12 uppercase tracking-widest font-[family-name:var(--font-numeric)]">Your venue is approved and ready.</p>
            <button onClick={() => supabase.from('venues').update({ status: 'active' }).eq('id', user.id).then(() => checkSession())}
              className="w-full py-8 bg-[#86B3A0] text-[#1A1F36] rounded-[40px] text-2xl shadow-md transition-transform active:scale-95 uppercase tracking-widest font-black italic">
              Enter Portal
            </button>
          </div>
        </AppShell>
      );

    case "active":
      return (
        <div className="min-h-screen bg-[#F8FBFC] flex flex-col pb-24 italic font-black">
          <header className="p-8 flex justify-between items-center">
            <h1 className="text-3xl font-[family-name:var(--font-gochi)] text-[#1A1F36] not-italic">menub</h1>
            <p className="text-[10px] text-[#8E9AAF] uppercase tracking-widest italic">{venue?.name}</p>
          </header>
          
          <main className="flex-1 px-6 overflow-y-auto">
            {activeTab === 'earnings' && (
              <div className="bg-white p-12 rounded-[50px] shadow-sm border border-[#EBF5F3] text-center">
                <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8E9AAF] mb-8 italic font-black">Net Revenue (Minus 7.5%)</h3>
                <div className="text-6xl font-[family-name:var(--font-gochi)] text-[#1A1F36] not-italic">£0.00</div>
              </div>
            )}
            
            {activeTab === 'storefront' && (
               <Storefront venueName={venue?.name} />
            )}

            {activeTab === 'profile' && (
              <div className="bg-white p-8 rounded-[40px] shadow-sm border border-[#EBF5F3]">
                <h3 className="text-[10px] uppercase tracking-widest text-[#8E9AAF] mb-4 italic font-black">Venue Profile</h3>
                <p className="text-[#1A1F36] font-black uppercase tracking-tight">{venue?.address1}, {venue?.town}</p>
                <p className="text-[#86B3A0] text-[9px] mt-6 uppercase tracking-[0.3em] border-t pt-4 border-[#F8FBFC] font-black">Compliance Documents Verified 🔒</p>
              </div>
            )}
          </main>

          <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#EBF5F3] px-8 py-6 flex justify-between items-center rounded-t-[40px] shadow-lg">
            <button onClick={() => setActiveTab('earnings')} className={`flex flex-col items-center gap-1 ${activeTab === 'earnings' ? 'text-[#86B3A0]' : 'text-[#BCCAD6]'}`}>
              <span className="text-2xl">💰</span><span className="text-[8px] uppercase tracking-widest italic font-black">Earnings</span>
            </button>
            <button onClick={() => setActiveTab('storefront')} className={`flex flex-col items-center gap-1 ${activeTab === 'storefront' ? 'text-[#86B3A0]' : 'text-[#BCCAD6]'}`}>
              <span className="text-3xl">🏬</span><span className="text-[8px] uppercase tracking-widest italic font-black">Storefront</span>
            </button>
            <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-[#86B3A0]' : 'text-[#BCCAD6]'}`}>
              <span className="text-2xl">👤</span><span className="text-[8px] uppercase tracking-widest italic font-black">Profile</span>
            </button>
          </nav>
        </div>
      );
      
    default:
      return null;
  }
}