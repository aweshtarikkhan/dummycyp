"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function SetupAdminPage() {
  const [status, setStatus] = useState("Checking...");
  const router = useRouter();

  useEffect(() => {
    async function setup() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setStatus("Please login first! Go back to home page and login.");
        return;
      }

      setStatus(`Found user: ${user.email}. Setting up profile and admin rights...`);

      // 1. Upsert the profile (handles both insert and update automatically)
      const { error } = await supabase.from("profiles").upsert({
        id: user.id,
        name: user.user_metadata?.name || "Awesh",
        mobile_no: user.user_metadata?.mobile_no || "9999999999",
        role: "super_admin"
      });

      if (error) {
        setStatus("Error creating profile: " + error.message);
      } else {
        setStatus("Success! Profile updated and you are now a Super Admin. Redirecting...");
        setTimeout(() => router.push("/admin"), 2000);
      }
    }

    setup();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
        <h1 className="text-2xl font-bold mb-4 text-brand-700">Admin Setup Tool</h1>
        <p className="text-slate-600 mb-6">{status}</p>
        <button 
          onClick={() => router.push("/")}
          className="text-sm text-brand-600 underline"
        >
          Go back Home
        </button>
      </div>
    </div>
  );
}
