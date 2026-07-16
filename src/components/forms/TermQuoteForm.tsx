"use client";

import { useState } from "react";
import Stepper from "@/components/ui/Stepper";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { useQuoteDraft } from "@/lib/useQuoteDraft";
import { calcTermPremium } from "@/lib/calculatePremium";
import { formatINR } from "@/lib/formatCurrency";
import { siteConfig } from "@/lib/siteConfig";

const steps = [
  { id: 1, label: "Profile" },
  { id: 2, label: "Income" },
  { id: 3, label: "Cover" },
  { id: 4, label: "Contact" },
  { id: 5, label: "Summary" },
];

interface Draft {
  dob: string;
  gender: string;
  smoker: string;
  annualIncome: string;
  coverAmount: string;
  policyTerm: string;
  phone: string;
}

const INIT: Draft = { dob: "", gender: "male", smoker: "no", annualIncome: "", coverAmount: "100", policyTerm: "30", phone: "" };

interface Props { onClose?: () => void; }

export default function TermQuoteForm({ onClose }: Props) {
  const [draft, setDraft] = useQuoteDraft<Draft>("term", INIT);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Partial<Record<keyof Draft, string>>>({});

  const update = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => ({ ...d, [k]: v }));

  const validate = (): boolean => {
    const e: typeof errors = {};
    if (step === 1 && !draft.dob) e.dob = "Required";
    if (step === 4 && !/^\d{10}$/.test(draft.phone)) e.phone = "Enter valid 10-digit mobile";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate()) setStep((s) => Math.min(s + 1, 5)); };
  const prev = () => setStep((s) => Math.max(s - 1, 1));

  const age = draft.dob ? new Date().getFullYear() - new Date(draft.dob).getFullYear() : 30;
  const estPremium = calcTermPremium(age, parseInt(draft.coverAmount) || 100, parseInt(draft.policyTerm) || 30, draft.smoker === "yes");
  const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Hi! I need term insurance. Age: ${age}, Cover: ₹${draft.coverAmount}L, Term: ${draft.policyTerm} yrs. Mobile: ${draft.phone}`)}`;

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-neutral-900">Term Insurance Quote</h2>
        {onClose && (
          <button onClick={onClose} className="text-neutral-400 hover:text-neutral-600 p-1">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        )}
      </div>

      <Stepper steps={steps} currentStep={step} className="mb-8 justify-center" />

      <div className="min-h-[200px]">
        {step === 1 && (
          <div className="space-y-4">
            <Input label="Date of birth" type="date" value={draft.dob} onChange={(e) => update("dob", e.target.value)} error={errors.dob} required />
            <div>
              <p className="text-sm font-medium text-neutral-700 mb-2">Gender</p>
              <div className="flex gap-3">
                {[{ value: "male", label: "Male" }, { value: "female", label: "Female" }].map((opt) => (
                  <button key={opt.value} onClick={() => update("gender", opt.value)}
                    className={`flex-1 rounded-lg border-2 py-2.5 text-sm font-medium transition-colors ${draft.gender === opt.value ? "border-brand-700 bg-brand-50 text-brand-700" : "border-neutral-200 text-neutral-700"}`}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-700 mb-2">Do you smoke?</p>
              <div className="flex gap-3">
                {[{ value: "no", label: "Non-smoker" }, { value: "yes", label: "Smoker" }].map((opt) => (
                  <button key={opt.value} onClick={() => update("smoker", opt.value)}
                    className={`flex-1 rounded-lg border-2 py-2.5 text-sm font-medium transition-colors ${draft.smoker === opt.value ? "border-brand-700 bg-brand-50 text-brand-700" : "border-neutral-200 text-neutral-700"}`}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <Select label="Annual income" value={draft.annualIncome} onChange={(e) => update("annualIncome", e.target.value)}
              placeholder="Select income range"
              options={[
                { label: "Under ₹3 Lakh", value: "3" },
                { label: "₹3–6 Lakh", value: "5" },
                { label: "₹6–10 Lakh", value: "8" },
                { label: "₹10–20 Lakh", value: "15" },
                { label: "₹20–50 Lakh", value: "35" },
                { label: "Above ₹50 Lakh", value: "75" },
              ]} />
            <p className="text-xs text-neutral-500">Used to suggest adequate cover amount (typically 10–15× annual income).</p>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <Select label="Cover amount" value={draft.coverAmount} onChange={(e) => update("coverAmount", e.target.value)}
              options={[50, 75, 100, 150, 200, 300, 500].map((v) => ({ label: `₹${v} Lakh`, value: v }))} />
            <Select label="Policy term" value={draft.policyTerm} onChange={(e) => update("policyTerm", e.target.value)}
              options={[10, 15, 20, 25, 30, 35, 40].map((v) => ({ label: `${v} Years`, value: v }))} />
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <p className="text-sm text-neutral-600">Enter your mobile to receive your quote.</p>
            <Input label="Mobile number" type="tel" value={draft.phone} onChange={(e) => update("phone", e.target.value)} error={errors.phone} placeholder="10-digit number" required />
          </div>
        )}

        {step === 5 && (
          <div className="space-y-5">
            <div className="rounded-xl border border-brand-200 bg-brand-50 p-5 text-center">
              <p className="text-sm text-neutral-600 mb-1">Estimated Annual Premium</p>
              <p className="font-display text-4xl font-bold text-brand-700">{formatINR(estPremium)}</p>
              <p className="text-xs text-neutral-400 mt-1">Age {age} · ₹{draft.coverAmount}L cover · {draft.policyTerm} yrs · {draft.smoker === "yes" ? "Smoker" : "Non-smoker"}</p>
            </div>
            <p className="text-xs text-neutral-500 text-center">Indicative premium. Actual may vary by insurer.</p>
            <a href={waLink} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-lg bg-[#25D366] py-3 text-sm font-semibold text-white hover:bg-[#1ebe5d] transition-colors">
              Talk to an Expert on WhatsApp
            </a>
            <a href="/term-insurance"
              className="block w-full rounded-lg bg-brand-700 py-3 text-center text-sm font-semibold text-white hover:bg-brand-800 transition-colors">
              See Matching Plans →
            </a>
          </div>
        )}
      </div>

      {step < 5 && (
        <div className="mt-8 flex justify-between">
          <Button variant="ghost" onClick={prev} disabled={step === 1}>← Back</Button>
          <Button onClick={next}>{step === 4 ? "Get Quote →" : "Next →"}</Button>
        </div>
      )}
    </div>
  );
}
