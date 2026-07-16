import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Careers — Join CheckYourPremium",
  description: "Build your career at CheckYourPremium. We are hiring insurance advisors, tech engineers, and digital marketing professionals in Bhopal.",
};

const openings = [
  { title: "Insurance Advisor",          dept: "Sales",       type: "Full-time", location: "Bhopal",  desc: "Help customers compare and buy the right insurance plans. Minimum 1 year experience in insurance sales." },
  { title: "Senior Insurance Advisor",   dept: "Sales",       type: "Full-time", location: "Bhopal",  desc: "Lead a team of advisors, handle high-value clients, and drive revenue growth. 3+ years in insurance." },
  { title: "Claims Executive",           dept: "Operations",  type: "Full-time", location: "Bhopal",  desc: "Assist customers through the claims process, liaise with insurers, and ensure timely settlements." },
  { title: "Digital Marketing Executive",dept: "Marketing",   type: "Full-time", location: "Bhopal",  desc: "Manage SEO, SEM, and social media campaigns. Experience with Google Ads and Meta Ads preferred." },
  { title: "Frontend Developer",         dept: "Technology",  type: "Full-time", location: "Remote",  desc: "Build and maintain our Next.js web application. Experience with TypeScript and Tailwind CSS required." },
  { title: "Customer Support Executive", dept: "Support",     type: "Full-time", location: "Bhopal",  desc: "Handle customer inquiries via phone, email, and WhatsApp. Fluent Hindi and English required." },
];

const perks = [
  { icon: "💰", title: "Competitive Salary",   desc: "Market-leading pay with performance bonuses." },
  { icon: "📈", title: "Growth Opportunities", desc: "Fast-track promotions in a growing company." },
  { icon: "🏥", title: "Health Insurance",     desc: "Comprehensive health cover for you and family." },
  { icon: "🎓", title: "Learning Budget",      desc: "Annual budget for courses and certifications." },
  { icon: "🏖️", title: "Paid Time Off",        desc: "Generous leave policy including festival holidays." },
  { icon: "🤝", title: "Great Culture",        desc: "Collaborative, inclusive, and mission-driven team." },
];

const deptColors: Record<string, string> = {
  "Sales":       "bg-brand-100 text-brand-700",
  "Operations":  "bg-green-100 text-green-700",
  "Marketing":   "bg-purple-100 text-purple-700",
  "Technology":  "bg-blue-100 text-blue-700",
  "Support":     "bg-amber-100 text-amber-700",
};

export default function CareersPage() {
  return (
    <>
      <div className="bg-gradient-to-br from-brand-900 to-brand-800 text-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold mb-4">
            🚀 We&apos;re Hiring!
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Join Our Mission to Simplify Insurance
          </h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Be part of a team that helps millions of Indians make better financial decisions. Work with passionate people in a fast-growing insurtech company.
          </p>
        </div>
      </div>

      {/* Perks */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="font-display text-2xl font-bold text-neutral-900 mb-2 text-center">Why Work With Us?</h2>
          <p className="text-neutral-500 text-center mb-8">We take care of our people so they can take care of our customers.</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {perks.map((p) => (
              <div key={p.title} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                <div className="text-3xl mb-2">{p.icon}</div>
                <h3 className="font-bold text-neutral-900 text-sm mb-1">{p.title}</h3>
                <p className="text-xs text-neutral-500">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open positions */}
      <section className="py-14 bg-neutral-50">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="font-display text-2xl font-bold text-neutral-900 mb-2">Open Positions</h2>
          <p className="text-neutral-500 mb-8">{openings.length} openings across departments</p>
          <div className="space-y-4">
            {openings.map((job) => (
              <div key={job.title} className="rounded-2xl border border-neutral-200 bg-white p-6 flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="font-bold text-neutral-900">{job.title}</h3>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${deptColors[job.dept] ?? "bg-neutral-100 text-neutral-700"}`}>
                      {job.dept}
                    </span>
                    <span className="rounded-full bg-neutral-100 text-neutral-500 px-2.5 py-0.5 text-xs">{job.type}</span>
                    <span className="rounded-full bg-neutral-100 text-neutral-500 px-2.5 py-0.5 text-xs">📍 {job.location}</span>
                  </div>
                  <p className="text-sm text-neutral-600">{job.desc}</p>
                </div>
                <a href={`mailto:${siteConfig.email}?subject=Application: ${job.title}`}
                  className="shrink-0 rounded-xl border-2 border-brand-700 px-5 py-2.5 text-sm font-bold text-brand-700 hover:bg-brand-50 transition-colors text-center">
                  Apply Now
                </a>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-brand-50 border border-brand-200 p-6 text-center">
            <p className="font-semibold text-neutral-900 mb-2">Don&apos;t see a role that fits?</p>
            <p className="text-sm text-neutral-500 mb-4">Send us your CV and we&apos;ll reach out when a matching position opens.</p>
            <a href={`mailto:${siteConfig.email}?subject=Open Application`}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-800 transition-colors">
              📧 Send Open Application
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
