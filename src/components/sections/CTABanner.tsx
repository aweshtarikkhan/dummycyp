"use client";

import { AnimatedSection } from "@/components/motion";
import { scaleIn } from "@/lib/motion";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

export default function CTABanner() {
  return (
    <AnimatedSection as="section" className="bg-neutral-50 py-14" variants={scaleIn}>
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-3xl overflow-hidden shadow-xl bg-white flex flex-col md:flex-row">
          
          {/* Left Side (White) */}
          <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600 mb-6 w-max">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              Expert Insurance Advisors
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
              Need Help Choosing<br />a Right Plan?
            </h2>
            <p className="text-slate-500 text-base leading-relaxed mb-8 max-w-md">
              Answer a few quick questions and get personalized plan recommendations tailored to your needs and budget.
            </p>
            
            {/* 3 Features */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 leading-none mb-1">100% Free</p>
                  <p className="text-[11px] text-slate-500">No hidden charges</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 leading-none mb-1">Quick & Easy</p>
                  <p className="text-[11px] text-slate-500">Takes less than 2 min</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7z" /></svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 leading-none mb-1">Secure & Private</p>
                  <p className="text-[11px] text-slate-500">Your data is safe</p>
                </div>
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex items-center gap-6">
              <EnquiryButton variant="accent" className="bg-[#e86012] hover:bg-[#d0530e] text-white px-8 py-3.5 rounded-xl text-base shadow-md font-bold transition-all">
                💬 Get Free Quote
              </EnquiryButton>
              <button className="text-brand-700 font-bold text-sm hover:underline flex items-center gap-1">
                Learn More <span>&gt;</span>
              </button>
            </div>
          </div>
          
          {/* Right Side (Blue) */}
          <div className="md:w-[420px] bg-[#1e60b2] p-10 flex flex-col items-center justify-center text-center text-white relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(#ffffff33_2px,transparent_2px)] [background-size:12px_12px] opacity-30"></div>
            
            <div className="w-24 h-24 rounded-full bg-brand-100 flex items-center justify-center text-5xl mb-6 shadow-xl border-4 border-white overflow-hidden relative z-10">
              👨‍💼
            </div>
            
            <h3 className="font-display text-3xl font-bold mb-2">Free Advice</h3>
            <p className="text-blue-200 text-sm mb-10">No obligation. Just clarity.</p>
            
            <div className="grid grid-cols-2 gap-4 w-full mb-10">
              {[
                { v: "6 Days", l: "Available", icon: "📅" },
                { v: "< 2 min", l: "Response", icon: "⚡" },
                { v: "20+",    l: "Insurers", icon: "👥"  },
                { v: "Free",   l: "Always", icon: "🎖️"   },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl bg-white/10 border border-white/15 p-4 flex items-center gap-3 text-left">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-lg shrink-0">
                    {s.icon}
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-white leading-tight">{s.v}</p>
                    <p className="text-xs text-blue-200">{s.l}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex items-center gap-2 text-xs font-medium text-blue-200 pt-6 border-t border-white/10 w-full justify-center">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              Trusted by thousands of happy customers
            </div>
          </div>
          
        </div>
      </div>
    </AnimatedSection>
  );
}
