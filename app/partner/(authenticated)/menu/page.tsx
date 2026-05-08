"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function PartnerMenu() {
  const router = useRouter();
  const [venueId, setVenueId] = useState<number | null>(null);
  
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedId = localStorage.getItem('menub_partner_id');
    if (savedId) setVenueId(parseInt(savedId));
  }, []);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!venueId) { alert("Session error: Please log in again."); return; }
    
    setLoading(true);
    try {
      const { error: offerError } = await supabase
        .from('offers')
        .insert([{ venue_id: venueId, title, details }]);
      
      if (offerError) throw offerError;

      const { error: menuError } = await supabase
        .from('menus')
        .insert([{ 
          venue_id: venueId, 
          item_name: itemName, 
          description, 
          price: parseFloat(price) || 0, 
          category 
        }]);
      
      if (menuError) throw menuError;

      // THE WIN: BROADCAST COMPLETE -> RETURN TO UPLOAD PAGE
      router.push("/partner/test"); 
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FBFC] flex flex-col items-center py-12 px-6 text-[#1A1F36] pb-32">
      <div className="max-w-md w-full">
        
        {/* CENTERED NAVY BRANDING */}
        <div className="mb-10 text-center pt-4">
          <h1 className="text-5xl font-[family-name:var(--font-gochi)] text-[#1A1F36]">
            MENUB
          </h1>
        </div>

        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-[10px] text-[#8E9AAF] uppercase tracking-[0.3em] font-black italic">
              Your Digital Storefront
            </h2>
            <p className="text-[#BCCAD6] font-black text-[9px] uppercase tracking-widest italic">
              Visible to customers within 1km.
            </p>
          </div>

          <form onSubmit={handlePublish} className="space-y-6">
            
            {/* Module A: Featured Item */}
            <div className="bg-white rounded-[35px] shadow-sm border border-[#EBF5F3] p-8 space-y-4">
              <h3 className="text-[10px] font-black uppercase text-black tracking-[0.2em] italic">
                Featured Menu Item
              </h3>
              <input 
                placeholder="Item Name" 
                className="w-full p-4 bg-[#F8FBFC] border border-[#EBF5F3] rounded-2xl text-sm outline-none font-[family-name:var(--font-gochi)]" 
                value={itemName} 
                onChange={(e) => setItemName(e.target.value)} 
              />
              <textarea 
                placeholder="Description" 
                className="w-full h-20 p-4 bg-[#F8FBFC] border border-[#EBF5F3] rounded-2xl text-sm outline-none resize-none font-[family-name:var(--font-gochi)]" 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
              />
              <div className="flex gap-4">
                <input 
                  type="number"
                  placeholder="Price (£)" 
                  className="w-1/2 p-4 bg-[#F8FBFC] border border-[#EBF5F3] rounded-2xl text-sm outline-none font-[family-name:var(--font-gochi)]" 
                  value={price} 
                  onChange={(e) => setPrice(e.target.value)} 
                />
                <input 
                  placeholder="Category" 
                  className="w-1/2 p-4 bg-[#F8FBFC] border border-[#EBF5F3] rounded-2xl text-sm outline-none font-[family-name:var(--font-gochi)]" 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)} 
                />
              </div>
            </div>

            {/* Module B: Featured Offer */}
            <div className="bg-white rounded-[35px] shadow-sm border border-[#EBF5F3] p-8 space-y-4">
              <h3 className="text-[10px] font-black uppercase text-black tracking-[0.2em] italic">
                Featured Offer
              </h3>
              <input 
                placeholder="Offer Title" 
                className="w-full p-4 bg-[#F8FBFC] border border-[#EBF5F3] rounded-2xl text-sm outline-none font-[family-name:var(--font-gochi)]" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
              />
              <textarea 
                placeholder="Offer Details" 
                className="w-full h-20 p-4 bg-[#F8FBFC] border border-[#EBF5F3] rounded-2xl text-sm outline-none resize-none font-[family-name:var(--font-gochi)]" 
                value={details} 
                onChange={(e) => setDetails(e.target.value)} 
              />
            </div>

            {/* Final Submission */}
            <div className="pt-4 text-center">
              <button 
                type="submit"
                disabled={loading}
                className="w-full py-5 bg-[#86B3A0] text-white rounded-[25px] font-[family-name:var(--font-gochi)] text-2xl shadow-lg hover:bg-[#76a390] transition-all tracking-wide disabled:opacity-50"
              >
                {loading ? "Publishing..." : "Publish to MENUB Map"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}