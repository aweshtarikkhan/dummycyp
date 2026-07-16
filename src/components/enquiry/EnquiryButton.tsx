"use client";

import { useEnquiry, type InsuranceType } from "./EnquiryContext";
import { cn } from "@/lib/cn";

interface Props {
  insuranceType?: InsuranceType;
  prefillMessage?: string;
  className?: string;
  children?: React.ReactNode;
  variant?: "primary" | "accent" | "ghost" | "whatsapp";
  size?: "sm" | "md" | "lg";
}

const variantClass = {
  primary:  "bg-brand-700 text-white hover:bg-brand-800 shadow-sm",
  accent:   "bg-accent-500 text-white hover:bg-accent-600 shadow-sm",
  ghost:    "border-2 border-brand-700 text-brand-700 hover:bg-brand-50",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebe5d] shadow-sm",
};

const sizeClass = {
  sm: "px-3 py-1.5 text-xs rounded-lg",
  md: "px-4 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3 text-sm rounded-xl",
};

export default function EnquiryButton({
  insuranceType,
  prefillMessage,
  className,
  children = "Get Free Quote",
  variant = "accent",
  size = "md",
}: Props) {
  const { openEnquiry } = useEnquiry();

  return (
    <button
      onClick={() => openEnquiry(insuranceType, prefillMessage)}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-bold transition-colors",
        variantClass[variant],
        sizeClass[size],
        className
      )}
    >
      {children}
    </button>
  );
}
