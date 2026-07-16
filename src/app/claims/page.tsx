import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

export const metadata: Metadata = {
  title: "Claim Support — CheckYourPremium",
  description: "Need to file a claim? Our dedicated claims team will guide you through every step. Health, car, term, and investment claim support.",
};

const steps = [
  { n: "01", title: "Notify Us Immediately",    desc: "Call or WhatsApp us as soon as a claim event occurs. For cashless claims, inform us at least 48 hours before planned hospitalisation.",   icon: "📞" },
  { n: "02", title: "Document Collection",       desc: "We guide you to gather the correct documents — bills, reports, FIR (for accidents), and policy details. We help you organise everything.", icon: "📄" },
  { n: "03", title: "Claim Filing",              desc: "Our team files the claim directly with the insurer on your behalf or guides you step-by-step through the insurer&apos;s portal.",        icon: "📝" },
  { n: "04", title: "Follow-Up & Settlement",   desc: "We track your claim status, follow up with the insurer, and ensure the fastest possible settlement. We fight for you.",                   icon: "✅" },
];

const claimTypes = [
  {
    type: "Health Insurance",
    emoji: "❤️",
    cashless: "Visit a network hospital, show your policy card. The hospital bills the insurer directly.",
    reimbursement: "Pay at hospital, collect bills, submit documents within 30 days of discharge.",
    docs: ["Duly filled claim form", "Original hospital bills & receipts", "Discharge summary", "Doctor&apos;s prescriptions", "Investigation reports (X-ray, blood tests)", "KYC documents (Aadhaar, PAN)"],
  },
  {
    type: "Car Insurance",
    emoji: "🚗",
    cashless: "Drive to a network garage. The insurer pays the garage directly after survey.",
    reimbursement: "Get repairs done, pay yourself, submit bills for reimbursement.",
    docs: ["Claim form", "Copy of RC, driving licence, and policy", "FIR copy (if theft or third-party involved)", "Repair estimate", "Original repair bills & receipts"],
  },
  {
    type: "Term Life Insurance",
    emoji: "☂️",
    cashless: "N/A",
    reimbursement: "Nominee submits death claim documents. Insurer pays the sum assured to nominee.",
    docs: ["Claim intimation form", "Original policy document", "Death certificate (certified copy)", "Nominee&apos;s KYC (Aadhaar, PAN, bank details)", "Medical records (if death due to illness)", "FIR/post-mortem report (if accidental death)"],
  },
];

export default function ClaimsPage() {
  const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi! I need help with a claim.")}`;

  return (
    <>
      <div className="bg-gradient-to-r from-brand-900 to-brand-700 text-white py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h1 className="font-display text-4xl font-bold mb-3">Claim Support</h1>
          <p className="text-blue-200 max-w-2xl mb-6">We stay by your side through the entire claim journey — from filing to settlement. No fine print, no runaround.</p>
          <div className="flex flex-wrap gap-3">
            <a href={waLink} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1ebe5d] transition-colors">
              💬 WhatsApp Claim Help
            </a>

          </div>
        </div>
      </div>

      {/* How we help */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="font-display text-2xl font-bold text-neutral-900 mb-8 text-center">How Our Claims Support Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-neutral-200 bg-white p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-700 font-bold text-sm flex items-center justify-center shrink-0">{s.n}</div>
                  <span className="text-2xl">{s.icon}</span>
                </div>
                <h3 className="font-bold text-neutral-900 mb-2 text-sm">{s.title}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed" dangerouslySetInnerHTML={{ __html: s.desc }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Claim guides per category */}
      <section className="py-14 bg-neutral-50">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="font-display text-2xl font-bold text-neutral-900 mb-8">Claim Guides by Insurance Type</h2>
          <div className="space-y-6">
            {claimTypes.map((c) => (
              <div key={c.type} className="rounded-2xl border border-neutral-200 bg-white overflow-hidden">
                <div className="bg-neutral-50 border-b border-neutral-200 px-6 py-4 flex items-center gap-3">
                  <span className="text-2xl">{c.emoji}</span>
                  <h3 className="font-bold text-neutral-900">{c.type}</h3>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {c.cashless !== "N/A" && (
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-success-600 mb-2">Cashless Claim</p>
                      <p className="text-sm text-neutral-600 leading-relaxed">{c.cashless}</p>
                    </div>
                  )}
                  <div className={c.cashless === "N/A" ? "md:col-span-1" : ""}>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-700 mb-2">
                      {c.cashless === "N/A" ? "How to Claim" : "Reimbursement Claim"}
                    </p>
                    <p className="text-sm text-neutral-600 leading-relaxed">{c.reimbursement}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">Documents Needed</p>
                    <ul className="space-y-1">
                      {c.docs.map((d) => (
                        <li key={d} className="flex items-start gap-1.5 text-xs text-neutral-600">
                          <span className="text-success-600 shrink-0 mt-0.5">✓</span>
                          <span dangerouslySetInnerHTML={{ __html: d }} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-white border-t border-neutral-100">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="font-display text-2xl font-bold text-neutral-900 mb-3">Need Immediate Claim Help?</h2>
          <p className="text-neutral-500 mb-6">Our claims specialists are available Mon–Sat, 9am–8pm. Don&apos;t navigate the claims process alone.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={waLink} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold text-white hover:bg-[#1ebe5d] transition-colors">
              💬 WhatsApp Claim Support
            </a>

          </div>
        </div>
      </section>
    </>
  );
}
