"use client";

import { useState } from "react";
import Stepper from "@/components/ui/Stepper";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { useQuoteDraft } from "@/lib/useQuoteDraft";
import { calcHealthPremium } from "@/lib/calculatePremium";
import { formatINR } from "@/lib/formatCurrency";
import { siteConfig } from "@/lib/siteConfig";

const steps = [
  { id: 1, label: "Cover For" },
  { id: 2, label: "Members" },
  { id: 3, label: "City" },
  { id: 4, label: "Health" },
  { id: 5, label: "Contact" },
  { id: 6, label: "Summary" },
];

const PRE_EXISTING = ["Diabetes", "Hypertension", "Heart Disease", "Asthma", "Thyroid", "None of the above"];

interface Draft {
  coverFor: string;
  selfAge: string;
  spouseAge: string;
  childCount: string;
  city: string;
  pincode: string;
  preExisting: string[];
  phone: string;
}

const INIT: Draft = { coverFor: "self", selfAge: "", spouseAge: "", childCount: "0", city: "", pincode: "", preExisting: [], phone: "" };

interface Props {
  onClose?: () => void;
}

export default function HealthQuoteForm({ onClose }: Props) {
  const [draft, setDraft] = useQuoteDraft<Draft>("health", INIT);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Partial<Record<keyof Draft, string>>>({});

  const update = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => ({ ...d, [k]: v }));

  const validate = (): boolean => {
    const e: typeof errors = {};
    if (step === 2 && !draft.selfAge) e.selfAge = "Required";
    if (step === 3 && !draft.city) e.city = "Required";
    if (step === 5 && !/^\d{10}$/.test(draft.phone)) e.phone = "Enter valid 10-digit mobile";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate()) setStep((s) => Math.min(s + 1, 6)); };
  const prev = () => setStep((s) => Math.max(s - 1, 1));

  const age = parseInt(draft.selfAge) || 30;
  const hasPreExisting = draft.preExisting.length > 0 && !draft.preExisting.includes("None of the above");
  const estimatedPremium = calcHealthPremium(age, 10, hasPreExisting);
  const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Hi! I need health insurance for ${draft.coverFor}. Age: ${draft.selfAge}, City: ${draft.city}. Mobile: ${draft.phone}`)}`;

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-neutral-900">Health Insurance Quote</h2>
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
            <p className="font-medium text-neutral-800 mb-4">Who do you want to insure?</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "self", label: "Self" },
                { value: "self+spouse", label: "Self + Spouse" },
                { value: "family", label: "Family" },
                { value: "parents", label: "Parents" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => update("coverFor", opt.value)}
                  className={`rounded-lg border-2 py-3 text-sm font-medium transition-colors ${draft.coverFor === opt.value ? "border-brand-700 bg-brand-50 text-brand-700" : "border-neutral-200 text-neutral-700 hover:border-neutral-300"}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <Input label="Age of self" type="number" min={18} max={70} value={draft.selfAge} onChange={(e) => update("selfAge", e.target.value)} error={errors.selfAge} placeholder="e.g. 32" required />
            {(draft.coverFor === "self+spouse" || draft.coverFor === "family") && (
              <Input label="Age of spouse" type="number" min={18} max={70} value={draft.spouseAge} onChange={(e) => update("spouseAge", e.target.value)} placeholder="e.g. 30" />
            )}
            {draft.coverFor === "family" && (
              <Select label="Number of children" value={draft.childCount} onChange={(e) => update("childCount", e.target.value)} options={[0, 1, 2, 3].map((n) => ({ label: n.toString(), value: n }))} />
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <Input label="City" value={draft.city} onChange={(e) => update("city", e.target.value)} error={errors.city} placeholder="e.g. Mumbai" required />
            <Input label="PIN code" value={draft.pincode} onChange={(e) => update("pincode", e.target.value)} placeholder="e.g. 400001" hint="Optional — helps find nearby hospitals" />
          </div>
        )}

        {step === 4 && (
          <div>
            <p className="font-medium text-neutral-800 mb-1">Any pre-existing conditions?</p>
            <p className="text-sm text-neutral-500 mb-4">Select all that apply</p>
            <div className="space-y-2">
              {PRE_EXISTING.map((cond) => (
                <label key={cond} className="flex items-center gap-3 rounded-lg border border-neutral-200 px-4 py-3 cursor-pointer hover:bg-neutral-50">
                  <input
                    type="checkbox"
                    checked={draft.preExisting.includes(cond)}
                    onChange={(e) => {
                      const next = e.target.checked ? [...draft.preExisting, cond] : draft.preExisting.filter((c) => c !== cond);
                      update("preExisting", next);
                    }}
                    className="accent-brand-700 w-4 h-4"
                  />
                  <span className="text-sm text-neutral-800">{cond}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <p className="text-sm text-neutral-600">We&apos;ll send your quote to this number. No spam calls.</p>
            <Input label="Mobile number" type="tel" value={draft.phone} onChange={(e) => update("phone", e.target.value)} error={errors.phone} placeholder="10-digit number" required />
          </div>
        )}

        {step === 6 && (
          <div className="space-y-5">
            <div className="rounded-xl border border-brand-200 bg-brand-50 p-5 text-center">
              <p className="text-sm text-neutral-600 mb-1">Estimated Annual Premium</p>
              <p className="font-display text-4xl font-bold text-brand-700">{formatINR(estimatedPremium)}</p>
              <p className="text-xs text-neutral-400 mt-1">For ₹10L cover · {draft.coverFor} · Age {draft.selfAge}</p>
            </div>
            <p className="text-xs text-neutral-500 text-center">Indicative premium. Actual premium may vary.</p>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-lg bg-[#25D366] py-3 text-sm font-semibold text-white hover:bg-[#1ebe5d] transition-colors"
            >
              Talk to an Expert on WhatsApp
            </a>
            <a
              href="/health-insurance"
              className="block w-full rounded-lg bg-brand-700 py-3 text-center text-sm font-semibold text-white hover:bg-brand-800 transition-colors"
            >
              See Matching Plans →
            </a>
          </div>
        )}
      </div>

      {/* Navigation */}
      {step < 6 && (
        <div className="mt-8 flex justify-between">
          <Button variant="ghost" onClick={prev} disabled={step === 1}>← Back</Button>
          <Button onClick={next}>
            {step === 5 ? "Get Quote →" : "Next →"}
          </Button>
        </div>
      )}
    </div>
  );
}
