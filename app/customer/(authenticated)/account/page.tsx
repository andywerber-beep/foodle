"use client";

import React, { useState, useRef } from "react";

export default function AccountPage() {
  const [name] = useState("Andy");
  const [image, setImage] = useState<string | null>(null);
  const [tags, setTags] = useState<string[]>(["Bakery", "Coffee"]);
  const [inputValue, setInputValue] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const addTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !tags.includes(inputValue.trim())) {
      setTags([...tags, inputValue.trim()]);
      setInputValue("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  return (
    <div className="pt-12 px-6 pb-32 flex flex-col gap-10 font-sans">
      <div className="flex flex-col items-center gap-4">
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="relative w-32 h-32 rounded-full bg-slate-100 border-4 border-white shadow-xl overflow-hidden cursor-pointer group"
        >
          {image ? (
            <img src={image} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#7eb3a3] text-4xl font-black italic">
              {name[0]}
            </div>
          )}
        </div>
        <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
        <h1 className="text-3xl font-black text-slate-800 tracking-tighter">{name}</h1>
      </div>

      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">My Tastes</h3>
        <form onSubmit={addTag} className="relative">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add preference (e.g. Italian)"
            className="w-full bg-white border border-slate-100 rounded-2xl py-4 px-5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#7eb3a3]/20"
          />
        </form>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button key={tag} onClick={() => removeTag(tag)} className="bg-[#7eb3a3] text-white text-[10px] font-black uppercase px-4 py-2 rounded-full flex items-center gap-2 shadow-sm active:scale-95 transition-transform">
              {tag} <span>×</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}