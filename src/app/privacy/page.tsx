import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy — CheckYourPremium",
  description: "Read CheckYourPremium's Privacy Policy. Learn how we collect, use, and protect your personal information.",
};

const sections = [
  {
    title: "1. Information We Collect",
    content: `We collect information you provide directly to us when you use our services, including:

• **Personal identification information**: Name, email address, phone number, date of birth, and address.
• **Insurance-related information**: Age, health details, vehicle registration, income, and other information necessary to generate insurance quotes.
• **Usage information**: How you interact with our website, including pages visited, links clicked, and time spent on pages.
• **Device information**: IP address, browser type, operating system, and device identifiers.

We do not collect payment information directly. Any transactions are processed through the respective insurer's platform.`,
  },
  {
    title: "2. How We Use Your Information",
    content: `We use the information we collect to:

• Generate insurance quotes and connect you with suitable insurance plans.
• Share your details with the insurer(s) you select to facilitate policy issuance.
• Respond to your queries, provide customer support, and process claim assistance requests.
• Send you insurance-related notifications, renewal reminders, and policy updates.
• Improve our platform, detect fraud, and ensure security.
• Comply with legal obligations as required by IRDAI and applicable Indian laws.`,
  },
  {
    title: "3. Information Sharing and Disclosure",
    content: `We may share your information with:

• **Insurance companies**: We share your details with the insurer(s) you choose to enable policy purchase. As an IRDAI-registered Web Aggregator, this sharing is mandatory for service delivery.
• **Service providers**: Trusted third-party vendors who assist us in operating our platform (e.g., hosting, analytics, SMS services), bound by confidentiality obligations.
• **Legal authorities**: When required by law, court order, or governmental authority.

We do **not** sell your personal information to third parties for marketing purposes.`,
  },
  {
    title: "4. Data Security",
    content: `We implement industry-standard technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. These include:

• SSL/TLS encryption for all data transmission.
• Access controls limiting employee access to personal data.
• Regular security audits and vulnerability assessments.

However, no method of transmission over the internet is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.`,
  },
  {
    title: "5. Cookies and Tracking Technologies",
    content: `Our website uses cookies and similar tracking technologies to enhance your experience. We use:

• **Essential cookies**: Required for the website to function correctly.
• **Analytics cookies**: To understand how visitors use our site (e.g., Google Analytics).
• **Preference cookies**: To remember your settings and preferences.

You can control cookie settings through your browser. Disabling cookies may limit certain features of our website.`,
  },
  {
    title: "6. Your Rights",
    content: `As an individual whose data we process, you have the right to:

• **Access**: Request a copy of the personal data we hold about you.
• **Correction**: Request correction of inaccurate or incomplete data.
• **Deletion**: Request deletion of your personal data, subject to legal obligations.
• **Withdrawal of consent**: Withdraw consent to data processing at any time (this may affect our ability to provide services).
• **Grievance**: Lodge a complaint with our Grievance Officer (see Section 9).

To exercise these rights, contact us at ${siteConfig.email}.`,
  },
  {
    title: "7. Data Retention",
    content: `We retain your personal data for as long as necessary to provide our services and comply with legal obligations. Typically:

• Insurance-related data is retained for 7 years as mandated by IRDAI regulations.
• Account data is retained until account deletion, plus a cooling-off period.
• Usage logs are retained for up to 2 years.`,
  },
  {
    title: "8. Third-Party Links",
    content: `Our website may contain links to third-party websites, including insurance companies. We are not responsible for the privacy practices of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.`,
  },
  {
    title: "9. Grievance Officer",
    content: `In accordance with Information Technology Act 2000 and IRDAI regulations, the details of our Grievance Officer are:

**Name**: Grievance Officer, CheckYourPremium
**Address**: ${siteConfig.address}
**Email**: ${siteConfig.email}
**Phone**: ${siteConfig.phoneDisplay}

We will respond to grievances within 30 days of receipt.`,
  },
  {
    title: "10. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically. Continued use of our services after changes constitutes acceptance of the updated policy.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <div className="bg-brand-900 text-white py-12">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="font-display text-4xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-blue-200">Last updated: April 2025</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="rounded-2xl bg-brand-50 border border-brand-200 p-5 mb-8 text-sm text-brand-800">
          <strong>Summary:</strong> We collect your details to generate insurance quotes and connect you with insurers. We share your data only with insurers you choose. We never sell your data. You have rights to access, correct, and delete your data.
        </div>

        <div className="space-y-8">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-lg font-bold text-neutral-900 mb-3">{s.title}</h2>
              <div className="text-sm text-neutral-600 leading-relaxed whitespace-pre-line"
                dangerouslySetInnerHTML={{ __html: s.content.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/•/g, "•") }} />
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-neutral-50 border border-neutral-200 p-5 text-sm text-neutral-600">
          <p><strong>Contact:</strong> For any privacy-related questions, write to us at <a href={`mailto:${siteConfig.email}`} className="text-brand-700 hover:underline">{siteConfig.email}</a> or call <a href={`tel:${siteConfig.phone}`} className="text-brand-700 hover:underline">{siteConfig.phoneDisplay}</a>.</p>
        </div>
      </div>
    </>
  );
}
