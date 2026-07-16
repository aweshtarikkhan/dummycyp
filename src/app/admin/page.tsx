"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { m } from "framer-motion";

export default function AdminDashboardOverview() {
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    activeChat: 0,
  });

  useEffect(() => {
    // In a real scenario, this would fetch aggregates from the DB
    // For now, we simulate fetching stats
    async function fetchStats() {
      const { count: leadsCount } = await supabase
        .from("leads")
        .select("*", { count: 'exact', head: true });
        
      const { count: newLeadsCount } = await supabase
        .from("leads")
        .select("*", { count: 'exact', head: true })
        .eq("status", "new");

      setStats({
        totalLeads: leadsCount || 0,
        newLeads: newLeadsCount || 0,
        activeChat: 0, // Placeholder
      });
    }

    fetchStats();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500 mt-1">Platform performance and key metrics at a glance.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <m.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-6"
        >
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Total Inquiries</p>
          <p className="text-4xl font-bold text-slate-900">{stats.totalLeads}</p>
        </m.div>
        <m.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-6"
        >
          <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-2">New Leads</p>
          <p className="text-4xl font-bold text-brand-700">{stats.newLeads}</p>
        </m.div>
        <m.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-6"
        >
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Active Chats</p>
          <p className="text-4xl font-bold text-slate-900">{stats.activeChat}</p>
        </m.div>
      </div>

      {/* Placeholder for Charts */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 min-h-[300px] flex items-center justify-center">
        <div className="text-center">
          <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <h3 className="text-lg font-bold text-slate-700">Analytics Data Visualization</h3>
          <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto">
            Once enough lead data is generated, conversion tracking charts will appear here.
          </p>
        </div>
      </div>
    </div>
  );
}
