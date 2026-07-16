import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

export const metadata: Metadata = {
  title: "Contact Us — CheckYourPremium",
  description: "Get in touch with CheckYourPremium. Call, WhatsApp, or email our insurance advisors for free guidance on any insurance plan.",
};

const channels = [

  {
    icon: "💬",
    title: "WhatsApp Chat",
    subtitle: "Instant response",
    value: "Chat with our advisor",
    href: `https://wa.me/${siteConfig.whatsapp}`,
    cta: "Open WhatsApp",
    bg: "bg-green-50 border-green-200",
    ctaClass: "bg-[#25D366] text-white hover:bg-[#1ebe5d]",
    external: true,
  },
  {
    icon: "📧",
    title: "Email Support",
    subtitle: "Reply within 24 hours",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    cta: "Send Email",
    bg: "bg-amber-50 border-amber-200",
    ctaClass: "bg-accent-500 text-white hover:bg-accent-600",
  },
];

const faqs = [
  { icon: "💳", q: "Is comparing plans on this site free?",      a: "Yes, 100% free. You pay the same premium as buying directly from the insurer." },
  { icon: "🛒", q: "Do I have to buy after comparing?",          a: "No. You can compare as many times as you want with no obligation to purchase." },
  { icon: "📄", q: "How do I raise a claim with support?",       a: "Call or WhatsApp us. Our dedicated claims team will guide you through the entire process." },
];

export default function ContactPage() {
  return (
    <>
      <div className="bg-gradient-to-r from-brand-900 to-brand-700 text-white py-12">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="font-display text-4xl font-bold mb-3">Contact Us</h1>
          <p className="text-blue-200 max-w-xl mx-auto">
            Get in touch with us
          </p>
        </div>
      </div>

      <section className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
            {channels.map((c) => (
              <div key={c.title} className={`rounded-2xl border-2 ${c.bg} p-6 flex flex-col`}>
                <div className="text-4xl mb-3">{c.icon}</div>
                <p className="font-bold text-neutral-900 mb-0.5">{c.title}</p>
                <p className="text-xs text-neutral-500 mb-2">{c.subtitle}</p>
                <p className="text-sm font-semibold text-neutral-700 mb-5 flex-1">{c.value}</p>
                <a href={c.href} target={c.external ? "_blank" : undefined} rel={c.external ? "noopener noreferrer" : undefined}
                  className={`inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${c.ctaClass}`}>
                  {c.cta}
                </a>
              </div>
            ))}
          </div>



          {/* FAQs */}
          <div className="text-center mb-8">
            <h2 className="font-display text-3xl font-bold text-neutral-900 mb-2 flex items-center justify-center gap-3">
              <span className="text-brand-600 bg-brand-50 w-10 h-10 rounded-full flex items-center justify-center text-2xl">❓</span>
              Frequently Asked Questions
            </h2>
            <p className="text-neutral-500">Find quick answers to the most common questions</p>
          </div>
          
          <div className="space-y-4 mb-12">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-neutral-200 bg-white p-5 cursor-pointer shadow-sm hover:border-brand-300 transition-colors">
                <summary className="flex items-center gap-4 list-none [&::-webkit-details-marker]:hidden outline-none">
                  <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center text-2xl shrink-0">
                    {f.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-lg text-neutral-900 group-open:text-brand-700 transition-colors">{f.q}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-neutral-100 flex items-center justify-center text-brand-600 font-medium text-2xl group-open:rotate-45 transition-transform shrink-0">
                    +
                  </div>
                </summary>
                <div className="pl-[4.5rem] pt-3 pb-1">
                  <p className="text-neutral-500">{f.a}</p>
                </div>
              </details>
            ))}
          </div>

          {/* CTA Box */}
          <div className="rounded-3xl bg-brand-50 border border-brand-100 p-8 md:p-12 flex flex-col md:flex-row items-center justify-center gap-10 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-200/50 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-200/50 rounded-full blur-3xl -ml-32 -mb-32"></div>

            <div className="shrink-0 relative z-10 w-40 h-40 flex items-center justify-center">
              {/* Headset illustration using emojis/simple shapes */}
              <div className="w-32 h-32 rounded-full bg-brand-100 flex items-center justify-center text-6xl relative z-10">
                💬
              </div>
              <div className="absolute inset-0 border-[6px] border-brand-700 rounded-full border-b-transparent rotate-45 opacity-90 z-0"></div>
              <div className="absolute bottom-4 left-1 w-6 h-12 bg-brand-700 rounded-full rotate-45 z-20"></div>
              <div className="absolute bottom-4 right-1 w-6 h-12 bg-brand-700 rounded-full -rotate-45 z-20"></div>
              <div className="absolute bottom-2 right-4 w-12 h-3 bg-brand-700 rounded-full -rotate-12 translate-y-4 z-20"></div>
            </div>

            <div className="flex-1 text-center md:text-left relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100/80 text-brand-700 text-sm font-bold mb-4">
                <span>👤</span> Need Personal Assistance?
              </div>
              
              <h3 className="font-display text-3xl font-bold text-neutral-900 mb-4">
                Talk to an Insurance Expert
              </h3>
              
              <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-4 gap-y-2 text-sm font-semibold text-neutral-700 mb-8">
                <span className="flex items-center gap-1.5"><span className="text-brand-600 bg-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] shadow-sm border border-brand-100">✓</span> Free Consultation</span>
                <span className="text-neutral-300 hidden md:block">|</span>
                <span className="flex items-center gap-1.5"><span className="text-brand-600 bg-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] shadow-sm border border-brand-100">✓</span> No Spam Calls</span>
                <span className="text-neutral-300 hidden md:block">|</span>
                <span className="flex items-center gap-1.5"><span className="text-brand-600 bg-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] shadow-sm border border-brand-100">✓</span> Claim Assistance</span>
              </div>
              
              <EnquiryButton size="lg" variant="primary">
                📞 Book a Call
              </EnquiryButton>
              <p className="text-xs text-neutral-500 mt-4">Our experts are available 7 days a week</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
