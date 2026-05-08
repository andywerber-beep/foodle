"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from "@/lib/supabase";
import AppShell from "../../components/AppShell";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError || !authData.user) {
      setErrorMsg("Invalid Credentials. Access Denied.");
      setLoading(false);
      return;
    }

    try {
      const { data: venueData, error: venueError } = await supabase
        .from('venues')
        .select('id')
        .eq('email', email)
        .single();

      if (venueError || !venueData) throw new Error("Venue profile not found.");

      localStorage.setItem('menub_partner_id', venueData.id);
      window.location.href = '/partner';
    } catch (err: any) {
      setErrorMsg(err.message);
      setLoading(false);
    }
  };

  return (
    <AppShell subHeader="Secure Access">
      <div className="w-full bg-white rounded-[40px] p-8 shadow-sm border border-[#EBF5F3]">
        <h2 className="text-2xl text-[#1A1F36] mb-8 font-black italic uppercase tracking-tight">
          Partner Login
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          {errorMsg && (
            <div className="bg-red-50 text-red-600 text-[10px] font-black uppercase p-4 rounded-2xl border border-red-100 text-center">
              {errorMsg}
            </div>
          )}

          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form-input-style" 
            required 
          />
          
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form-input-style" 
            required 
          />

          <button 
            type="submit" 
            disabled={loading} 
            className="w-full mt-4 py-5 bg-[#86B3A0] text-[#1A1F36] rounded-[30px] text-xl shadow-md hover:shadow-lg transition-all font-black italic tracking-[0.15em] uppercase disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Login"}
          </button>
        </form>

        <style jsx>{`
          .form-input-style {
            width: 100%;
            padding: 1rem 1.5rem;
            background-color: #F8FBFC;
            border-radius: 20px;
            border: none;
            color: #1A1F36;
            outline: none;
            font-family: var(--font-gochi);
            font-size: 1.125rem;
          }
          .form-input-style::placeholder {
            color: #BCCAD6;
          }
        `}</style>
      </div>
    </AppShell>
  );
}