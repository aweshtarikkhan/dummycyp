"use client";

import { useEnquiry, type InsuranceType } from "./EnquiryContext";

interface Props {
  insuranceType: InsuranceType;
  label?: string;
}

export default function CategoryHeroCTA({ insuranceType, label = "Get Free Quote" }: Props) {
  const { openEnquiry } = useEnquiry();
  return (
    <button
      onClick={() => openEnquiry(insuranceType)}
      className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-6 py-3 text-sm font-bold text-white hover:bg-accent-600 transition-colors shadow-sm"
    >
      {label}
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
      </svg>
    </button>
  );
}
