"use client";

import { useState, useEffect, useRef } from "react";
import { m, AnimatePresence } from "framer-motion";
import { useEnquiry, type InsuranceType } from "./EnquiryContext";
import { siteConfig } from "@/lib/siteConfig";
import { EASE_OUT, EASE_INOUT } from "@/lib/motion";
import { supabase } from "@/lib/supabase";

const INSURANCE_TYPES: InsuranceType[] = [
  "Health Insurance",
  "Car Insurance",
  "Term Life Insurance",
  "Investment Plans",
  "Other",
];

const TYPE_ICONS: Record<InsuranceType, string> = {
  "Health Insurance":    "❤️",
  "Car Insurance":       "🚗",
  "Term Life Insurance": "☂️",
  "Investment Plans":    "📈",
  "Other":               "📋",
};

const COVER_OPTIONS: Record<InsuranceType, string[]> = {
  "Health Insurance":    ["₹3 Lakh", "₹5 Lakh", "₹10 Lakh", "₹20 Lakh", "₹50 Lakh+"],
  "Car Insurance":       ["Third Party Only", "Comprehensive", "Own Damage"],
  "Term Life Insurance": ["₹25 Lakh", "₹50 Lakh", "₹1 Crore", "₹2 Crore", "₹5 Crore+"],
  "Investment Plans":    ["₹500/mo", "₹1,000/mo", "₹5,000/mo", "₹10,000/mo", "₹25,000+/mo"],
  "Other":               ["Not sure yet"],
};

function buildWhatsAppMessage(fields: {
  name: string;
  phone: string;
  city: string;
  insuranceType: InsuranceType;
  cover: string;
  message: string;
}): string {
  const lines = [
    `Hi CheckYourPremium! 👋`,
    ``,
    `I'd like to enquire about *${fields.insuranceType}*.`,
    ``,
    `📋 *My Details:*`,
    `• Name: ${fields.name}`,
    `• Phone: ${fields.phone}`,
    `• City: ${fields.city}`,
    `• Insurance Type: ${fields.insuranceType}`,
    `• Cover Required: ${fields.cover}`,
    fields.message ? `• Message: ${fields.message}` : ``,
    ``,
    `Please help me find the best plan. Thank you!`,
  ].filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n");

  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(lines)}`;
}

export default function EnquiryModal() {
  const { state, closeEnquiry } = useEnquiry();
  const { open, prefillType, prefillMessage } = state;

  const [step, setStep]               = useState<1 | 2>(1);
  const [insuranceType, setType]      = useState<InsuranceType>(prefillType ?? "Health Insurance");
  const [cover, setCover]             = useState("");
  const [name, setName]               = useState("");
  const [phone, setPhone]             = useState("");
  const [city, setCity]               = useState("");
  const [message, setMessage]         = useState(prefillMessage ?? "");
  const [errors, setErrors]           = useState<Record<string, string>>({});
  const [submitted, setSubmitted]     = useState(false);
  const firstInputRef                 = useRef<HTMLInputElement>(null);

  // Sync prefill when modal opens
  useEffect(() => {
    if (open) {
      setType(prefillType ?? "Health Insurance");
      setMessage(prefillMessage ?? "");
      setCover("");
      setStep(1);
      setErrors({});
      setSubmitted(false);

      const fetchUserProfile = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data } = await supabase
            .from("profiles")
            .select("name, mobile_no")
            .eq("id", user.id)
            .single();
          if (data) {
            setName(prev => prev || data.name || "");
            setPhone(prev => prev || data.mobile_no || "");
          }
        }
      };
      fetchUserProfile();
    }
  }, [open, prefillType, prefillMessage]);

  // Auto-select first cover option when type changes
  useEffect(() => {
    setCover(COVER_OPTIONS[insuranceType][0]);
  }, [insuranceType]);

  // Focus first input when step changes
  useEffect(() => {
    if (open && step === 2) {
      setTimeout(() => firstInputRef.current?.focus(), 80);
    }
  }, [open, step]);

  // Trap escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") closeEnquiry(); };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [open, closeEnquiry]);

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!name.trim())              e.name  = "Please enter your name";
    if (!/^\d{10}$/.test(phone))   e.phone = "Enter a valid 10-digit mobile number";
    if (!city.trim())              e.city  = "Please enter your city";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;
    
    // Save lead to Supabase
    const { data: { user } } = await supabase.auth.getUser();
    await supabase.from("leads").insert([{
      user_id: user?.id || null,
      name,
      phone,
      email: null,
      insurance_type: `${insuranceType} - ${cover}`,
      status: "new"
    }]);

    setSubmitted(true);
    const url = buildWhatsAppMessage({ name, phone, city, insuranceType, cover, message });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const coverOptions = COVER_OPTIONS[insuranceType];

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <m.div
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeEnquiry}
            aria-hidden
          />

          {/* Modal panel */}
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Enquiry form"
            className="fixed inset-0 z-[61] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <m.div
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 10, opacity: 0 }}
              transition={{ ease: EASE_OUT, duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-brand-800 to-brand-700 px-6 py-5 text-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-accent-400 text-lg">✓</span>
                      <span className="text-xs font-semibold text-blue-200 uppercase tracking-wider">Free Consultation</span>
                    </div>
                    <h2 className="font-display text-xl font-bold">Get a Free Quote</h2>
                    <p className="text-sm text-blue-200 mt-0.5">
                      Fill in your details — our advisor will respond instantly on WhatsApp.
                    </p>
                  </div>
                  <button
                    onClick={closeEnquiry}
                    className="shrink-0 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                    aria-label="Close"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Step indicator */}
                <div className="flex items-center gap-2 mt-4">
                  {[1, 2].map((s) => (
                    <div key={s} className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        step >= s ? "bg-accent-500 text-white" : "bg-white/20 text-blue-200"
                      }`}>
                        {step > s ? "✓" : s}
                      </div>
                      <span className={`text-xs transition-colors ${step >= s ? "text-white" : "text-blue-300"}`}>
                        {s === 1 ? "Insurance Type" : "Your Details"}
                      </span>
                      {s < 2 && <div className="w-8 h-px bg-white/20 mx-1" />}
                    </div>
                  ))}
                </div>
              </div>

              {/* Body */}
              <div className="px-6 py-6">
                <AnimatePresence mode="wait">
                  {/* ── Step 1: Insurance type + cover ── */}
                  {step === 1 && (
                    <m.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: EASE_OUT, duration: 0.22 }}
                      className="space-y-5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-neutral-700 mb-3">
                          What are you looking for?
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {INSURANCE_TYPES.map((t) => (
                            <button
                              key={t}
                              onClick={() => setType(t)}
                              className={`flex items-center gap-2 rounded-xl border-2 px-3 py-2.5 text-xs font-semibold text-left transition-all ${
                                insuranceType === t
                                  ? "border-brand-600 bg-brand-50 text-brand-700"
                                  : "border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:bg-neutral-50"
                              }`}
                            >
                              <span className="text-base leading-none shrink-0">{TYPE_ICONS[t]}</span>
                              <span className="leading-tight">{t}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-neutral-700 mb-3">
                          How much cover do you need?
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {coverOptions.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => setCover(opt)}
                              className={`rounded-full border-2 px-3 py-1.5 text-xs font-semibold transition-all ${
                                cover === opt
                                  ? "border-accent-500 bg-accent-50 text-accent-600"
                                  : "border-neutral-200 text-neutral-500 hover:border-neutral-300"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </m.div>
                  )}

                  {/* ── Step 2: Contact details ── */}
                  {step === 2 && !submitted && (
                    <m.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: EASE_OUT, duration: 0.22 }}
                      className="space-y-4"
                    >
                      {/* Selected type recap */}
                      <div className="flex items-center gap-2 rounded-xl bg-brand-50 border border-brand-100 px-4 py-2.5">
                        <span className="text-lg">{TYPE_ICONS[insuranceType]}</span>
                        <div>
                          <p className="text-xs text-neutral-500">Selected</p>
                          <p className="text-sm font-semibold text-brand-700">{insuranceType} — {cover}</p>
                        </div>
                        <button
                          onClick={() => setStep(1)}
                          className="ml-auto text-xs text-brand-600 hover:text-brand-800 font-semibold underline"
                        >
                          Change
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="col-span-2 sm:col-span-1">
                          <label className="block text-xs font-semibold text-neutral-600 mb-1">
                            Full Name <span className="text-danger-600">*</span>
                          </label>
                          <input
                            ref={firstInputRef}
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Rahul Sharma"
                            className={`w-full h-10 rounded-xl border-2 px-3 text-sm focus:outline-none focus:border-brand-600 transition-colors ${
                              errors.name ? "border-danger-500 bg-danger-100/30" : "border-neutral-200"
                            }`}
                          />
                          {errors.name && <p className="text-[11px] text-danger-600 mt-1">{errors.name}</p>}
                        </div>

                        <div className="col-span-2 sm:col-span-1">
                          <label className="block text-xs font-semibold text-neutral-600 mb-1">
                            Mobile Number <span className="text-danger-600">*</span>
                          </label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 rounded-l-xl border-2 border-r-0 border-neutral-200 bg-neutral-50 text-sm text-neutral-500 font-medium">
                              +91
                            </span>
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                              placeholder="10-digit number"
                              className={`flex-1 h-10 rounded-r-xl border-2 border-l-0 px-3 text-sm focus:outline-none focus:border-brand-600 transition-colors ${
                                errors.phone ? "border-danger-500 bg-danger-100/30" : "border-neutral-200"
                              }`}
                            />
                          </div>
                          {errors.phone && <p className="text-[11px] text-danger-600 mt-1">{errors.phone}</p>}
                        </div>

                        <div className="col-span-2">
                          <label className="block text-xs font-semibold text-neutral-600 mb-1">
                            City <span className="text-danger-600">*</span>
                          </label>
                          <input
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="e.g. Bhopal, Mumbai, Delhi"
                            className={`w-full h-10 rounded-xl border-2 px-3 text-sm focus:outline-none focus:border-brand-600 transition-colors ${
                              errors.city ? "border-danger-500 bg-danger-100/30" : "border-neutral-200"
                            }`}
                          />
                          {errors.city && <p className="text-[11px] text-danger-600 mt-1">{errors.city}</p>}
                        </div>

                        <div className="col-span-2">
                          <label className="block text-xs font-semibold text-neutral-600 mb-1">
                            Additional Message <span className="text-neutral-400">(optional)</span>
                          </label>
                          <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            rows={2}
                            placeholder="Any specific requirement, pre-existing condition, or question..."
                            className="w-full rounded-xl border-2 border-neutral-200 px-3 py-2 text-sm focus:outline-none focus:border-brand-600 transition-colors resize-none"
                          />
                        </div>
                      </div>
                    </m.div>
                  )}

                  {/* ── Success state ── */}
                  {step === 2 && submitted && (
                    <m.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ ease: EASE_OUT, duration: 0.3 }}
                      className="py-6 text-center space-y-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-success-100 border-4 border-success-600/30 flex items-center justify-center text-3xl mx-auto">
                        ✅
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-neutral-900 mb-1">
                          WhatsApp Opened!
                        </h3>
                        <p className="text-sm text-neutral-500">
                          Your enquiry has been composed. Just tap <strong>Send</strong> in WhatsApp to connect with our advisor instantly.
                        </p>
                      </div>
                      <button
                        onClick={closeEnquiry}
                        className="rounded-xl border-2 border-neutral-200 px-6 py-2.5 text-sm font-semibold text-neutral-600 hover:bg-neutral-50 transition-colors"
                      >
                        Close
                      </button>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer actions */}
              {!submitted && (
                <div className="px-6 pb-6 flex items-center gap-3">
                  {step === 2 && (
                    <button
                      onClick={() => setStep(1)}
                      className="flex items-center gap-1.5 rounded-xl border-2 border-neutral-200 px-4 py-2.5 text-sm font-semibold text-neutral-600 hover:bg-neutral-50 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                      </svg>
                      Back
                    </button>
                  )}

                  {step === 1 ? (
                    <button
                      onClick={() => setStep(2)}
                      className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-brand-700 py-2.5 text-sm font-bold text-white hover:bg-brand-800 transition-colors"
                    >
                      Continue
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      className="flex-1 flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] py-2.5 text-sm font-bold text-white hover:bg-[#1ebe5d] transition-colors shadow-sm"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.848L.057 23.816a.5.5 0 00.61.637l6.126-1.456A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.89 0-3.668-.516-5.19-1.417l-.371-.22-3.843.914.974-3.737-.24-.385A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                      </svg>
                      Send on WhatsApp
                    </button>
                  )}
                </div>
              )}

              {/* Privacy note */}
              {!submitted && (
                <p className="px-6 pb-5 text-center text-[11px] text-neutral-400">
                  🔒 Your details are only shared with our advisor on WhatsApp. No spam calls.
                </p>
              )}
            </m.div>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}
