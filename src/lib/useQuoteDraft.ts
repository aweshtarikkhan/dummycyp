"use client";

import { useState, useEffect } from "react";

export function useQuoteDraft<T>(key: string, initial: T): [T, (v: T | ((prev: T) => T)) => void] {
  const [state, setState] = useState<T>(() => {
    if (typeof window === "undefined") return initial;
    try {
      const raw = sessionStorage.getItem(`cyp_draft_${key}`);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(`cyp_draft_${key}`, JSON.stringify(state));
    } catch {
      // sessionStorage not available
    }
  }, [key, state]);

  return [state, setState];
}
