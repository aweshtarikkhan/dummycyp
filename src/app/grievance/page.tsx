import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Grievance Redressal — CheckYourPremium",
  description: "File a complaint or grievance with CheckYourPremium. Our Grievance Officer will resolve your concern within 30 days.",
};

const steps = [
  { n: "Step 1", title: "Contact Customer Support", desc: `Email us at ${siteConfig.email} or call ${siteConfig.phoneDisplay}. Most issues are resolved within 24–48 hours.`, icon: "📞" },
  { n: "Step 2", title: "Escalate to Grievance Officer", desc: "If unsatisfied with the initial response, escalate to our Grievance Officer using the contact details below. You will receive a written acknowledgement within 3 business days.", icon: "📝" },
  { n: "Step 3", title: "IRDAI Bima Bharosa Portal", desc: "If your grievance is not resolved within 30 days, you may approach IRDAI through the Bima Bharosa portal at https://bimabharosa.irdai.gov.in or call the IRDAI helpline: 155255 / 1800 4254 732.", icon: "🏛️" },
];

export default function GrievancePage() {
  return (
    <>
      <div className="bg-brand-900 text-white py-12">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="font-display text-4xl font-bold mb-2">Grievance Redressal</h1>
          <p className="text-blue-200">We take every complaint seriously. Here&apos;s how to reach us.</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12">
        {/* Grievance Officer card */}
        <div className="rounded-2xl border-2 border-brand-200 bg-brand-50 p-6 mb-10">
          <div className="flex items-start gap-4">
            <span className="text-4xl">🧑‍⚖️</span>
            <div>
              <h2 className="font-display text-xl font-bold text-neutral-900 mb-1">Grievance Officer</h2>
              <p className="text-sm text-neutral-600 mb-3">In accordance with the IRDAI Web Aggregator Regulations, 2017</p>
              <div className="space-y-1.5 text-sm text-neutral-700">
                <p><strong>Company:</strong> CheckYourPremium ({siteConfig.irdaiReg})</p>
                <p><strong>Address:</strong> {siteConfig.address}</p>
                <p><strong>Email:</strong> <a href={`mailto:${siteConfig.email}`} className="text-brand-700 hover:underline">{siteConfig.email}</a></p>
                <p><strong>Phone:</strong> <a href={`tel:${siteConfig.phone}`} className="text-brand-700 hover:underline">{siteConfig.phoneDisplay}</a></p>
                <p><strong>Response Time:</strong> Within 30 days of receipt of grievance</p>
              </div>
            </div>
          </div>
        </div>

        {/* Process */}
        <h2 className="font-display text-xl font-bold text-neutral-900 mb-6">Grievance Redressal Process</h2>
        <div className="space-y-4 mb-10">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl border border-neutral-200 bg-white p-5 flex gap-4">
              <div className="text-3xl shrink-0">{s.icon}</div>
              <div>
                <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-0.5">{s.n}</p>
                <h3 className="font-bold text-neutral-900 mb-1">{s.title}</h3>
                <p className="text-sm text-neutral-600">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* What to include */}
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 mb-10">
          <h2 className="font-display text-lg font-bold text-neutral-900 mb-4">What to Include in Your Grievance</h2>
          <ul className="space-y-2">
            {[
              "Your full name and contact details (phone, email)",
              "Policy number or quote reference (if applicable)",
              "Name of the insurer involved (if applicable)",
              "Detailed description of your complaint",
              "Steps you have already taken to resolve the issue",
              "Relevant documents (screenshots, emails, policy copy)",
              "Your desired resolution",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-neutral-600">
                <span className="text-brand-600 shrink-0 mt-0.5">✓</span>{item}
              </li>
            ))}
          </ul>
        </div>

        {/* IRDAI */}
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <h2 className="font-display text-lg font-bold text-neutral-900 mb-3">🏛️ IRDAI Grievance Portal</h2>
          <p className="text-sm text-neutral-600 mb-3">
            If your complaint is not resolved within 30 days, or you are dissatisfied with our response, you may lodge a complaint directly with IRDAI:
          </p>
          <ul className="space-y-1 text-sm text-neutral-600">
            <li>🌐 <strong>Portal:</strong> <span className="text-brand-700">https://bimabharosa.irdai.gov.in</span></li>
            <li>📞 <strong>Helpline:</strong> 155255 or 1800 4254 732 (Toll-free)</li>
            <li>📧 <strong>Email:</strong> complaints@irdai.gov.in</li>
          </ul>
        </div>
      </div>
    </>
  );
}
