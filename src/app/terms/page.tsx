import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Terms of Use — CheckYourPremium",
  description: "Read the Terms of Use for CheckYourPremium. Understand your rights and responsibilities when using our insurance comparison platform.",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: "By accessing or using CheckYourPremium (\"the Platform\"), you agree to be bound by these Terms of Use and our Privacy Policy. If you do not agree to these terms, please do not use the Platform.",
  },
  {
    title: "2. Nature of Services",
    content: `CheckYourPremium is an IRDAI-registered Web Aggregator (${siteConfig.irdaiReg}). Our services include:

• Displaying and comparing insurance products from registered insurers.
• Providing insurance-related information and tools.
• Facilitating contact between users and insurance providers.
• Providing claim assistance support.

**We are not an insurer.** We do not underwrite, issue, or guarantee any insurance policy. All policies are issued by and the responsibility of the respective insurer.`,
  },
  {
    title: "3. Eligibility",
    content: "You must be at least 18 years of age and a resident of India to use this Platform. By using our services, you represent that you meet these eligibility requirements.",
  },
  {
    title: "4. Accuracy of Information",
    content: `You are responsible for providing accurate and complete information when using our services. Inaccurate information may result in incorrect quotes or claim rejection by the insurer.

Premium figures shown on this Platform are **indicative only** and are subject to change based on underwriting by the insurer. Always verify final premium with the insurer before purchasing.`,
  },
  {
    title: "5. Intellectual Property",
    content: "All content on this Platform — including text, graphics, logos, and software — is the property of CheckYourPremium or its content suppliers, protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without prior written permission.",
  },
  {
    title: "6. Prohibited Conduct",
    content: `You agree not to:

• Use the Platform for any unlawful purpose.
• Submit false or misleading information.
• Attempt to gain unauthorised access to any part of the Platform.
• Use automated tools, bots, or scrapers to extract data.
• Interfere with or disrupt the Platform's functionality.
• Use the Platform to harass, abuse, or harm others.`,
  },
  {
    title: "7. Disclaimer of Warranties",
    content: "The Platform is provided \"as is\" and \"as available\" without warranties of any kind, express or implied. We do not warrant that the Platform will be uninterrupted, error-free, or free of viruses. Insurance information is for guidance only and should not be construed as professional financial advice.",
  },
  {
    title: "8. Limitation of Liability",
    content: "To the maximum extent permitted by law, CheckYourPremium shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the Platform or any insurance product purchased through it. Our total liability to you for any claim shall not exceed the platform service fee paid by you (if any).",
  },
  {
    title: "9. Third-Party Links and Services",
    content: "Our Platform may link to third-party websites and services. We have no control over their content, privacy policies, or practices. Inclusion of any link does not imply endorsement.",
  },
  {
    title: "10. Governing Law",
    content: "These Terms are governed by the laws of India. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts in Bhopal, Madhya Pradesh.",
  },
  {
    title: "11. Changes to Terms",
    content: "We reserve the right to modify these Terms at any time. Changes will be effective upon posting to the Platform. Continued use of the Platform after changes constitutes your acceptance.",
  },
  {
    title: "12. Contact",
    content: `For questions about these Terms, contact us at:\n\n**CheckYourPremium**\n${siteConfig.address}\n📞 ${siteConfig.phoneDisplay}\n📧 ${siteConfig.email}`,
  },
];

export default function TermsPage() {
  return (
    <>
      <div className="bg-brand-900 text-white py-12">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="font-display text-4xl font-bold mb-2">Terms of Use</h1>
          <p className="text-blue-200">Last updated: April 2025</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 mb-8 text-sm text-amber-800">
          <strong>Important:</strong> By using this website, you agree to these terms. Please read them carefully. CheckYourPremium is an insurance web aggregator, not an insurer.
        </div>

        <div className="space-y-8">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-lg font-bold text-neutral-900 mb-3">{s.title}</h2>
              <div className="text-sm text-neutral-600 leading-relaxed whitespace-pre-line"
                dangerouslySetInnerHTML={{ __html: s.content.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
