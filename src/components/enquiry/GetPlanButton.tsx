"use client";

import { useEnquiry, type InsuranceType } from "./EnquiryContext";
import { cn } from "@/lib/cn";

interface Props {
  insuranceType: InsuranceType;
  planName: string;
  insurerName?: string;
  className?: string;
  children?: React.ReactNode;
  variant?: "primary" | "whatsapp" | "accent" | "ghost";
  fullWidth?: boolean;
}

const variantClass = {
  primary:  "bg-brand-700 text-white hover:bg-brand-800",
  accent:   "bg-accent-500 text-white hover:bg-accent-600",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebe5d]",
  ghost:    "border-2 border-brand-700 text-brand-700 hover:bg-brand-50",
};

export default function GetPlanButton({
  insuranceType,
  planName,
  insurerName,
  className,
  children,
  variant = "primary",
  fullWidth = true,
}: Props) {
  const { openEnquiry } = useEnquiry();

  const prefillMsg = insurerName
    ? `I'm interested in ${planName} by ${insurerName}.`
    : `I'm interested in ${planName}.`;

  return (
    <button
      onClick={() => openEnquiry(insuranceType, prefillMsg)}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl py-3 px-5 text-sm font-bold transition-colors shadow-sm",
        variantClass[variant],
        fullWidth && "w-full",
        className
      )}
    >
      {children ?? "Get This Plan"}
    </button>
  );
}
