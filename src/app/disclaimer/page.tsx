import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Disclaimer — CheckYourPremium",
  description: "Read the important disclaimers for CheckYourPremium. Understand the limitations of our insurance comparison services.",
};

export default function DisclaimerPage() {
  return (
    <>
      <div className="bg-brand-900 text-white py-12">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="font-display text-4xl font-bold mb-2">Disclaimer</h1>
          <p className="text-blue-200">Last updated: April 2025</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 space-y-8 text-sm text-neutral-600 leading-relaxed">

        <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-6 text-amber-900">
          <p className="font-bold text-base mb-2">⚠️ Important Notice</p>
          <p>{siteConfig.disclaimer}</p>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold text-neutral-900 mb-3">About CheckYourPremium</h2>
          <p>{siteConfig.irdaiReg}. CheckYourPremium is a licensed insurance web aggregator regulated by the Insurance Regulatory and Development Authority of India (IRDAI). We are not an insurance company and do not underwrite any insurance policy.</p>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold text-neutral-900 mb-3">Indicative Premiums</h2>
          <p>All premiums displayed on this website are <strong className="text-neutral-800">indicative and illustrative only</strong>. Actual premiums will vary based on:</p>
          <ul className="mt-3 space-y-1 ml-4">
            {["Your age, gender, and health status", "Location (city/PIN code)", "Sum insured or coverage amount", "Add-on covers selected", "Vehicle details (for car insurance)", "Tobacco/smoking status", "Insurer's underwriting guidelines at time of purchase"].map((item) => (
              <li key={item} className="flex items-start gap-2"><span className="text-brand-600 shrink-0">•</span>{item}</li>
            ))}
          </ul>
          <p className="mt-3">Always obtain a final quote from the insurer before making a purchase decision.</p>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold text-neutral-900 mb-3">Insurance Information</h2>
          <p>Information provided on this Platform, including product descriptions, benefit summaries, and FAQs, is for general informational purposes only. It does not constitute:</p>
          <ul className="mt-3 space-y-1 ml-4">
            {["Financial advice or investment advice", "Legal advice", "A recommendation to purchase any specific product", "A guarantee of coverage or claim settlement"].map((item) => (
              <li key={item} className="flex items-start gap-2"><span className="text-brand-600 shrink-0">•</span>{item}</li>
            ))}
          </ul>
          <p className="mt-3">Please read the policy wording, prospectus, and terms &amp; conditions of the specific insurance product carefully before purchasing.</p>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold text-neutral-900 mb-3">Claim Settlement</h2>
          <p>Claim settlement ratios and timelines displayed are based on publicly available IRDAI data and insurer disclosures. Past claim settlement performance does not guarantee future claim settlement. All claims are subject to the terms and conditions of the respective policy.</p>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold text-neutral-900 mb-3">Third-Party Content</h2>
          <p>This website may contain links to or references from third-party websites and resources. We do not control and are not responsible for the content, privacy policies, or accuracy of information on these external sites.</p>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold text-neutral-900 mb-3">Contact</h2>
          <p>For any questions or clarifications regarding this disclaimer, please contact us:</p>
          <div className="mt-3 rounded-xl bg-neutral-50 border border-neutral-200 p-4 space-y-1">
            <p><strong>CheckYourPremium</strong></p>
            <p>📍 {siteConfig.address}</p>
            <p>📞 <a href={`tel:${siteConfig.phone}`} className="text-brand-700 hover:underline">{siteConfig.phoneDisplay}</a></p>
            <p>📧 <a href={`mailto:${siteConfig.email}`} className="text-brand-700 hover:underline">{siteConfig.email}</a></p>
          </div>
        </div>
      </div>
    </>
  );
}
