"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    async function checkAccess() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/");
      } else {
        setAuthorized(true);
      }
      setLoading(false);
    }
    checkAccess();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-700"></div>
      </div>
    );
  }

  if (!authorized) return null;

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-neutral-200 shadow-sm flex flex-col">
        <div className="p-6 border-b border-neutral-100">
          <h2 className="font-bold text-xl text-brand-700">My Dashboard</h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link 
            href="/dashboard" 
            className={`block px-4 py-3 rounded-xl font-bold transition-colors ${
              pathname === "/dashboard" ? "bg-brand-50 text-brand-700" : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
            }`}
          >
            Profile Overview
          </Link>
          <Link 
            href="/dashboard/inquiries" 
            className={`block px-4 py-3 rounded-xl font-bold transition-colors ${
              pathname === "/dashboard/inquiries" ? "bg-brand-50 text-brand-700" : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
            }`}
          >
            My Inquiries
          </Link>
          <Link 
            href="/dashboard/chat" 
            className={`block px-4 py-3 rounded-xl font-bold transition-colors ${
              pathname === "/dashboard/chat" ? "bg-brand-50 text-brand-700" : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
            }`}
          >
            Support Chat
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">
        {children}
      </main>
    </div>
  );
}
