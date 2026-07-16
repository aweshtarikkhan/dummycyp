"use client";

import { useState } from "react";
import Stepper from "@/components/ui/Stepper";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { useQuoteDraft } from "@/lib/useQuoteDraft";
import { calcCarPremium } from "@/lib/calculatePremium";
import { formatINR } from "@/lib/formatCurrency";
import { siteConfig } from "@/lib/siteConfig";

const steps = [
  { id: 1, label: "Car Type" },
  { id: 2, label: "Car Details" },
  { id: 3, label: "History" },
  { id: 4, label: "Contact" },
  { id: 5, label: "Summary" },
];

interface Draft {
  isNew: string;
  regNumber: string;
  make: string;
  model: string;
  year: string;
  rtoCity: string;
  claimedLastYear: string;
  phone: string;
}

const INIT: Draft = { isNew: "no", regNumber: "", make: "", model: "", year: new Date().getFullYear().toString(), rtoCity: "", claimedLastYear: "no", phone: "" };

interface Props { onClose?: () => void; }

export default function CarQuoteForm({ onClose }: Props) {
  const [draft, setDraft] = useQuoteDraft<Draft>("car", INIT);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Partial<Record<keyof Draft, string>>>({});

  const update = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => ({ ...d, [k]: v }));

  const validate = (): boolean => {
    const e: typeof errors = {};
    if (step === 2 && draft.isNew === "no" && !draft.regNumber && !draft.make) e.regNumber = "Enter registration number or car details";
    if (step === 4 && !/^\d{10}$/.test(draft.phone)) e.phone = "Enter valid 10-digit mobile";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate()) setStep((s) => Math.min(s + 1, 5)); };
  const prev = () => setStep((s) => Math.max(s - 1, 1));

  const carAge = new Date().getFullYear() - parseInt(draft.year || "2020");
  const noClaim = draft.claimedLastYear === "no";
  const estPremium = calcCarPremium(500000, carAge, noClaim);
  const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Hi! I need car insurance. Reg: ${draft.regNumber || draft.make + " " + draft.model}, Year: ${draft.year}. Mobile: ${draft.phone}`)}`;

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-neutral-900">Car Insurance Quote</h2>
        {onClose && (
          <button onClick={onClose} className="text-neutral-400 hover:text-neutral-600 p-1">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        )}
      </div>

      <Stepper steps={steps} currentStep={step} className="mb-8 justify-center" />

      <div className="min-h-[200px]">
        {step === 1 && (
          <div>
            <p className="font-medium text-neutral-800 mb-4">Is this a new car?</p>
            <div className="grid grid-cols-2 gap-3">
              {[{ value: "yes", label: "New Car" }, { value: "no", label: "Existing Car" }].map((opt) => (
                <button key={opt.value} onClick={() => update("isNew", opt.value)}
                  className={`rounded-lg border-2 py-4 text-sm font-medium transition-colors ${draft.isNew === opt.value ? "border-brand-700 bg-brand-50 text-brand-700" : "border-neutral-200 text-neutral-700 hover:border-neutral-300"}`}>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            {draft.isNew === "no" ? (
              <Input label="Registration number" value={draft.regNumber} onChange={(e) => update("regNumber", e.target.value.toUpperCase())} placeholder="e.g. MH12AB1234" error={errors.regNumber} />
            ) : null}
            <Input label="Car make" value={draft.make} onChange={(e) => update("make", e.target.value)} placeholder="e.g. Maruti Suzuki" />
            <Input label="Model" value={draft.model} onChange={(e) => update("model", e.target.value)} placeholder="e.g. Swift Dzire" />
            <Select label="Year of manufacture" value={draft.year} onChange={(e) => update("year", e.target.value)}
              options={Array.from({ length: 15 }, (_, i) => new Date().getFullYear() - i).map((y) => ({ label: y.toString(), value: y }))} />
            <Input label="RTO city" value={draft.rtoCity} onChange={(e) => update("rtoCity", e.target.value)} placeholder="e.g. Mumbai" />
          </div>
        )}

        {step === 3 && (
          <div>
            <p className="font-medium text-neutral-800 mb-4">Did you make a claim last year?</p>
            <div className="grid grid-cols-2 gap-3">
              {[{ value: "yes", label: "Yes" }, { value: "no", label: "No (NCB applies)" }].map((opt) => (
                <button key={opt.value} onClick={() => update("claimedLastYear", opt.value)}
                  className={`rounded-lg border-2 py-3 text-sm font-medium transition-colors ${draft.claimedLastYear === opt.value ? "border-brand-700 bg-brand-50 text-brand-700" : "border-neutral-200 text-neutral-700 hover:border-neutral-300"}`}>
                  {opt.label}
                </button>
              ))}
            </div>
            {draft.claimedLastYear === "no" && (
              <p className="mt-3 text-sm text-success-600 bg-success-100 rounded-lg px-4 py-2">
                ✓ No-Claim Bonus applies — you save up to 20% on premium!
              </p>
            )}
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <p className="text-sm text-neutral-600">Enter your mobile number to receive your quote.</p>
            <Input label="Mobile number" type="tel" value={draft.phone} onChange={(e) => update("phone", e.target.value)} error={errors.phone} placeholder="10-digit number" required />
          </div>
        )}

        {step === 5 && (
          <div className="space-y-5">
            <div className="rounded-xl border border-brand-200 bg-brand-50 p-5 text-center">
              <p className="text-sm text-neutral-600 mb-1">Estimated Annual Premium</p>
              <p className="font-display text-4xl font-bold text-brand-700">{formatINR(estPremium)}</p>
              <p className="text-xs text-neutral-400 mt-1">For {draft.year} {draft.make} {draft.model} · {noClaim ? "NCB applied" : "No NCB"}</p>
            </div>
            <p className="text-xs text-neutral-500 text-center">Indicative premium. Based on ₹5L IDV.</p>
            <a href={waLink} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-lg bg-[#25D366] py-3 text-sm font-semibold text-white hover:bg-[#1ebe5d] transition-colors">
              Talk to an Expert on WhatsApp
            </a>
            <a href="/car-insurance"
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
