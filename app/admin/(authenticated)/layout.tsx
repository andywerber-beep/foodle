import React from 'react';
import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col justify-between">
        <div>
          <h1 className="font-brand font-black italic text-2xl tracking-tighter uppercase text-[#7eb3a3] mb-10">
            MENUB Admin
          </h1>
          
          <nav className="space-y-4">
            <Link href="/admin/dashboard" className="block p-3 rounded-lg hover:bg-slate-800 transition-colors uppercase font-black text-xs tracking-widest">
              Dashboard
            </Link>
            <Link href="/admin/audit-desk" className="block p-3 rounded-lg hover:bg-slate-800 transition-colors uppercase font-black text-xs tracking-widest text-[#7eb3a3]">
              Audit Desk
            </Link>
            <div className="my-2 border-t border-slate-700"></div>
            <Link href="/admin/venues" className="block p-3 rounded-lg hover:bg-slate-800 transition-colors uppercase font-black text-xs tracking-widest">
              Venues
            </Link>
            <Link href="/admin/customers" className="block p-3 rounded-lg hover:bg-slate-800 transition-colors uppercase font-black text-xs tracking-widest">
              Customers
            </Link>
            <Link href="/admin/reports" className="block p-3 rounded-lg hover:bg-slate-800 transition-colors uppercase font-black text-xs tracking-widest">
              Reports
            </Link>
            <Link href="/admin/employers" className="block p-3 rounded-lg hover:bg-slate-800 transition-colors uppercase font-black text-xs tracking-widest">
              Employers
            </Link>
            <div className="my-6 border-t border-slate-700"></div>
            <Link href="/admin/settlements" className="block p-3 rounded-lg hover:bg-red-900/30 transition-colors uppercase font-black text-xs tracking-widest text-red-400">
              Overview (Director)
            </Link>
          </nav>
        </div>
        
        <div className="text-[10px] text-slate-500 font-bold uppercase">
          v6.2.1 | Internal Use Only
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}