"use client";

import React, { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function VenueDetailsForm() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    businessName: "",
    address1: "",
    address2: "",
    town: "",
    postcode: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPassword = formData.password.trim();

    if (cleanPassword !== formData.confirmPassword.trim()) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: cleanPassword,
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error("Could not create account.");

      const { error: dbError } = await supabase
        .from('venues')
        .insert({
          id: authData.user.id,
          name: formData.businessName,
          address1: formData.address1,
          address2: formData.address2,
          town: formData.town,
          postcode: formData.postcode,
          email: formData.email,
          tel_number: formData.phone,
          status: 'compliance_pending'
        });

      if (dbError) throw dbError;
      window.location.reload();
      
    } catch (err: any) {
      alert("Registration failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white rounded-[40px] p-8 shadow-sm border border-[#EBF5F3]">
      <h2 className="text-2xl text-[#1A1F36] mb-8 font-black italic uppercase tracking-tight">
        Venue Details
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input name="businessName" placeholder="Business Name" className="form-input-style" onChange={handleInputChange} required />
        <input name="address1" placeholder="Address Line 1" className="form-input-style" onChange={handleInputChange} required />
        <input name="address2" placeholder="Address Line 2" className="form-input-style" onChange={handleInputChange} />
        <input name="town" placeholder="Town" className="form-input-style" onChange={handleInputChange} required />
        <input name="postcode" placeholder="Postcode" className="form-input-style" onChange={handleInputChange} required />
        <input name="email" type="email" placeholder="Email Address" className="form-input-style" onChange={handleInputChange} required />
        <input name="phone" type="tel" placeholder="Telephone" className="form-input-style" onChange={handleInputChange} required />
        
        <div className="relative">
          <input 
            name="password" 
            type={showPassword ? "text" : "password"} 
            placeholder="Password" 
            className="form-input-style pr-16" 
            onChange={handleInputChange} 
            required 
          />
          <button 
            type="button" 
            onClick={() => setShowPassword(!showPassword)} 
            className="absolute right-4 top-4 text-xs font-bold text-[#86B3A0]"
          >
            {showPassword ? "HIDE" : "SHOW"}
          </button>
        </div>

        <input name="confirmPassword" type="password" placeholder="Confirm Password" className="form-input-style" onChange={handleInputChange} required />

        <button 
          type="submit" 
          disabled={loading} 
          className="w-full mt-4 py-5 bg-[#86B3A0] text-[#1A1F36] rounded-[30px] text-xl shadow-md hover:shadow-lg transition-all font-black italic tracking-[0.15em] uppercase disabled:opacity-50"
        >
          {loading ? "Processing..." : "Continue"}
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
  );
}