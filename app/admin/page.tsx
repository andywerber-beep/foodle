"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminRootPage() {
  const router = useRouter();

  useEffect(() => {
    // This "pushes" the user into the dashboard automatically
    router.push("/admin/dashboard");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#1e293b] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-[#7eb3a3]/20 border-t-[#7eb3a3] rounded-full animate-spin" />
        <p className="text-[#7eb3a3] font-black uppercase tracking-[0.3em] text-[10px]">
          Initializing Command Centre
        </p>
      </div>
    </div>
  );
}