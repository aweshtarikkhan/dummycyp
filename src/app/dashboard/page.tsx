"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();
        setProfile(data);
      }
      setLoading(false);
    }
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-neutral-200 rounded w-1/4"></div>
        <div className="h-32 bg-white rounded-2xl border border-neutral-100"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-display font-bold text-neutral-900 mb-6">Welcome, {profile?.name || "User"}!</h1>
      
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 mb-8">
        <h2 className="text-xl font-bold text-neutral-800 mb-4">Profile Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-neutral-500 mb-1">Full Name</label>
            <p className="font-medium text-neutral-900">{profile?.name || "N/A"}</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-500 mb-1">Mobile Number</label>
            <p className="font-medium text-neutral-900">{profile?.mobile_no || "N/A"}</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-500 mb-1">Role</label>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
              {profile?.role || "User"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
