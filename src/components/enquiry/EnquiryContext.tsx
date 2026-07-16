"use client";

import { createContext, useContext, useState, useCallback } from "react";

export type InsuranceType =
  | "Health Insurance"
  | "Car Insurance"
  | "Term Life Insurance"
  | "Investment Plans"
  | "Other";

interface EnquiryState {
  open: boolean;
  prefillType?: InsuranceType;
  prefillMessage?: string;
}

interface EnquiryContextValue {
  state: EnquiryState;
  openEnquiry: (prefillType?: InsuranceType, prefillMessage?: string) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<EnquiryState>({ open: false });

  const openEnquiry = useCallback((prefillType?: InsuranceType, prefillMessage?: string) => {
    setState({ open: true, prefillType, prefillMessage });
  }, []);

  const closeEnquiry = useCallback(() => {
    setState({ open: false });
  }, []);

  return (
    <EnquiryContext.Provider value={{ state, openEnquiry, closeEnquiry }}>
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used within EnquiryProvider");
  return ctx;
}
