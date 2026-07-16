import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";
import CategoryHeroCTA from "@/components/enquiry/CategoryHeroCTA";

export const metadata: Metadata = {
  title: "About Us — CheckYourPremium",
  description: "Learn about CheckYourPremium — India's trusted IRDAI-licensed insurance web aggregator helping millions compare and buy insurance online.",
};

const stats = [
  { value: "20+",    label: "Insurance Partners"   },
  { value: "0",      label: "Hidden Charges"      },
  { value: "100%",   label: "Claim Assistance"       },
];

const values = [
  { icon: "⚖️", title: "Unbiased Always",      desc: "We display all plans, not just the ones earning us the highest commission. Your financial well-being comes first." },
  { icon: "🔒", title: "Privacy First",         desc: "Your data is shared only with the insurer you choose. We never sell your information to third parties." },
  { icon: "🧭", title: "Expert Guidance",       desc: "Our insurance advisors have years of industry experience. They guide — not push — you to the right plan." },
  { icon: "🤝", title: "Claims Commitment",     desc: "We stay by your side even after purchase. Our dedicated claims team helps you through every step." },
  { icon: "✅", title: "IRDAI Regulated",        desc: "Fully licensed as an IRDAI Web Aggregator. Every insurer and plan listed on our platform is IRDAI-approved." },
  { icon: "💡", title: "Simplicity",             desc: "Insurance jargon is confusing. We translate complex terms into plain language so you can decide with confidence." },
];

const team = [
  { name: "Rajesh Verma",    role: "Founder & CEO",           initials: "RV", color: "bg-brand-700"   },
  { name: "Priya Agarwal",   role: "Head of Products",        initials: "PA", color: "bg-emerald-600" },
  { name: "Arjun Mehta",     role: "Chief Insurance Officer", initials: "AM", color: "bg-accent-500"  },
  { name: "Nisha Sharma",    role: "Head of Customer Care",   initials: "NS", color: "bg-rose-600"    },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-900 to-brand-800 text-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-sm font-semibold mb-4">
            🏅 IRDAI Licensed Web Aggregator
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Helping Indians Make Smarter<br />Insurance Decisions
          </h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto mb-6">
            Empowers individuals and families to compare, understand, and choose the right insurance plans with complete transparency and confidence.
          </p>
          <div className="flex items-center justify-center gap-3">
            <CategoryHeroCTA insuranceType="Health Insurance" label="Compare Plans Free" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-neutral-100 py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-4xl font-bold text-brand-700 mb-1">{s.value}</p>
                <p className="text-sm text-neutral-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-neutral-50">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="font-display text-3xl font-bold text-neutral-900 mb-6">Our Story</h2>
          <div className="space-y-4 text-neutral-600 leading-relaxed">
            <h3 className="font-bold text-neutral-900 text-xl">Making Insurance Simple, Transparent, and Accessible</h3>
            <p>At CheckYourPremium, we believe that every Indian deserves access to the right insurance plan without confusion, hidden costs, or sales pressure.</p>
            <p>Our journey began with a simple observation: while insurance is one of the most important financial decisions a family makes, comparing policies and understanding premiums remains unnecessarily complicated. Customers often struggle to evaluate different plans, understand benefits, and determine whether they are paying the right premium for the coverage they receive.</p>
            <p>To solve this challenge, we created CheckYourPremium — an independent insurance comparison platform designed to empower consumers with clarity, transparency, and confidence. Our platform helps individuals and families compare plans from leading insurers, understand their options, and make informed decisions based on their unique needs and budget.</p>
            <p>Founded in Bhopal, CheckYourPremium combines technology with expert guidance to simplify the insurance-buying journey. Whether you&apos;re looking for health insurance, life insurance, motor insurance, or investment-linked plans, our goal is to help you find the most suitable coverage at the most competitive premium.</p>
            <p>Today, we continue to work towards a future where insurance is easy to understand, easy to compare, and easy to purchase — ensuring that every family can protect what matters most.</p>
            
            <h3 className="font-bold text-neutral-900 text-xl mt-8">Our Mission</h3>
            <p>To make insurance simple, transparent, and accessible for every Indian by enabling informed decisions through unbiased comparison and expert guidance.</p>
            
            <h3 className="font-bold text-neutral-900 text-xl mt-8">Our Vision</h3>
            <p>To become India&apos;s most trusted insurance comparison platform, helping millions of families secure their financial future with confidence.</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="font-display text-3xl font-bold text-neutral-900 mb-2 text-center">Our Values</h2>
          <p className="text-neutral-500 text-center mb-10">The principles that guide every decision we make.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-neutral-200 bg-white p-6 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-neutral-900 mb-2">{v.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* IRDAI */}
      <section className="py-12 bg-white border-t border-neutral-200">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="inline-flex items-center gap-3 rounded-2xl border-2 border-accent-200 bg-accent-50 px-6 py-4">
            <span className="text-3xl">📋</span>
            <div className="text-left">
              <p className="font-bold text-neutral-900 text-sm">IRDAI Registered Web Aggregator</p>
              <p className="text-xs text-neutral-500 mt-0.5">{siteConfig.irdaiReg}</p>
            </div>
            <a href={siteConfig.irdaiCertPath} target="_blank" rel="noopener noreferrer"
              className="ml-2 rounded-lg bg-accent-500 text-white px-3 py-1.5 text-xs font-bold hover:bg-accent-600 transition-colors">
              View Certificate
            </a>
          </div>

        </div>
      </section>
    </>
  );
}
