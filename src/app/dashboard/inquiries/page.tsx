"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Inquiry = {
  id: string;
  name: string;
  insurance_type: string;
  status: "new" | "in-progress" | "closed";
  created_at: string;
};

export default function MyInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInquiries() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("leads")
        .select("id, name, insurance_type, status, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (data) {
        setInquiries(data as Inquiry[]);
      }
      setLoading(false);
    }

    fetchInquiries();
  }, []);

  const getStatusStyle = (status: string) => {
    switch(status) {
      case "new": return "bg-blue-100 text-blue-800";
      case "in-progress": return "bg-yellow-100 text-yellow-800";
      case "closed": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-neutral-200 rounded w-1/4"></div>
        <div className="h-64 bg-white rounded-2xl border border-neutral-100"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-display font-bold text-neutral-900 mb-6">My Inquiries</h1>
      
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
        {inquiries.length === 0 ? (
          <div className="p-8 text-center text-neutral-500">
            <p className="mb-4">You have no active inquiries.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-neutral-50 text-neutral-600 border-b border-neutral-200 font-semibold uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="px-6 py-4">Insurance Type</th>
                  <th className="px-6 py-4">Name Used</th>
                  <th className="px-6 py-4">Date Submitted</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {inquiries.map((inq) => (
                  <tr key={inq.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-neutral-900">
                      {inq.insurance_type || "General Inquiry"}
                    </td>
                    <td className="px-6 py-4 text-neutral-600">
                      {inq.name}
                    </td>
                    <td className="px-6 py-4 text-neutral-500">
                      {new Date(inq.created_at).toLocaleDateString("en-IN", {
                        day: "2-digit", month: "short", year: "numeric"
                      })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${getStatusStyle(inq.status)}`}>
                        {inq.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
