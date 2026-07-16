import type { Metadata } from "next";
import Link from "next/link";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

export const metadata: Metadata = {
  title: "Insurance Guides — Learn About Insurance | CheckYourPremium",
  description: "Read comprehensive guides on health, car, term life, and investment insurance. Understand what to buy, how much cover you need, and how to file claims.",
};

const guides = [
  {
    category: "Health Insurance",
    emoji: "❤️",
    color: "border-rose-200 bg-rose-50",
    tagColor: "bg-rose-100 text-rose-700",
    link: "/health-insurance",
    articles: [
      { title: "How Much Health Cover Do You Actually Need?",               desc: "A step-by-step guide to choosing the right sum insured for individuals and families.",              readTime: "5 min" },
      { title: "Family Floater vs Individual Plans — Which to Choose?",      desc: "Understand the key differences and decide what saves you more money.",                              readTime: "4 min" },
      { title: "What Is Pre-Existing Disease Waiting Period?",               desc: "How waiting periods work and which insurers offer the shortest waiting periods.",                    readTime: "3 min" },
      { title: "Cashless vs Reimbursement Claims — Know the Difference",     desc: "Learn when to use each and how to avoid claim rejection.",                                          readTime: "4 min" },
      { title: "Top 10 Health Insurance Mistakes Indians Make",              desc: "Avoid these common pitfalls when buying or renewing your health policy.",                            readTime: "6 min" },
    ],
  },
  {
    category: "Car Insurance",
    emoji: "🚗",
    color: "border-amber-200 bg-amber-50",
    tagColor: "bg-amber-100 text-amber-700",
    link: "/car-insurance",
    articles: [
      { title: "Comprehensive vs Third-Party Insurance — What You Need",     desc: "Mandatory vs optional cover, and when comprehensive makes financial sense.",                        readTime: "4 min" },
      { title: "What Is IDV and How Does It Affect Your Premium?",           desc: "Understand Insured Declared Value and how to set it correctly at renewal.",                        readTime: "3 min" },
      { title: "How No Claim Bonus (NCB) Can Save You 50%",                 desc: "Maximize your NCB and keep it even when you switch insurers.",                                       readTime: "4 min" },
      { title: "Zero Depreciation Add-On — Is It Worth It?",                desc: "The maths behind zero dep and when you should include it in your policy.",                          readTime: "3 min" },
      { title: "Car Insurance Claim Process Step-by-Step",                  desc: "What to do immediately after an accident or theft. Practical checklist.",                           readTime: "5 min" },
    ],
  },
  {
    category: "Term Life Insurance",
    emoji: "☂️",
    color: "border-blue-200 bg-blue-50",
    tagColor: "bg-blue-100 text-blue-700",
    link: "/term-insurance",
    articles: [
      { title: "How Much Term Life Cover Does Your Family Need?",            desc: "Use the income replacement method to arrive at the exact cover amount.",                            readTime: "5 min" },
      { title: "Why Term Insurance is the Best Life Cover",                  desc: "Pure protection at the lowest cost — here&apos;s why term beats endowment every time.",          readTime: "4 min" },
      { title: "Claim Settlement Ratio — How to Evaluate an Insurer",       desc: "Why CSR matters and which insurers have the highest ratios in India.",                              readTime: "3 min" },
      { title: "Understanding Term Insurance Riders",                        desc: "Critical illness, accidental death, waiver of premium — what&apos;s worth adding.",               readTime: "4 min" },
      { title: "Online vs Offline Term Insurance — Key Differences",        desc: "Why online term plans are 30–40% cheaper and how to buy safely.",                                  readTime: "3 min" },
    ],
  },
  {
    category: "Investment Plans",
    emoji: "📈",
    color: "border-green-200 bg-green-50",
    tagColor: "bg-green-100 text-green-700",
    link: "/investment",
    articles: [
      { title: "ULIP vs Mutual Fund — Which Is Better for You?",             desc: "A clear comparison of returns, charges, lock-in, and tax benefits.",                                readTime: "6 min" },
      { title: "How to Maximize Section 80C Tax Savings",                    desc: "ELSS, PPF, life insurance — optimize your ₹1.5 lakh deduction limit.",                             readTime: "4 min" },
      { title: "Understanding Guaranteed Return Plans",                      desc: "Fixed returns with insurance cover — who should buy and who should skip.",                          readTime: "4 min" },
      { title: "NPS vs ULIP for Retirement — Detailed Comparison",          desc: "Tax benefits, lock-in, liquidity, and returns — a head-to-head for long-term planning.",            readTime: "5 min" },
      { title: "What Is Section 10(10D) Tax-Free Maturity?",                desc: "How to structure your life insurance policy to get tax-free maturity proceeds.",                   readTime: "3 min" },
    ],
  },
];

export default function GuidesPage() {
  return (
    <>
      <div className="bg-gradient-to-r from-brand-900 to-brand-700 text-white py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h1 className="font-display text-4xl font-bold mb-3">Insurance Guides</h1>
          <p className="text-blue-200 max-w-2xl">
            Clear, jargon-free guides written by insurance experts to help you make informed decisions at every stage of your insurance journey.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-12 space-y-10">
        {guides.map((g) => (
          <div key={g.category}>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xl">{g.emoji}</span>
              <h2 className="font-display text-xl font-bold text-neutral-900">{g.category} Guides</h2>
              <Link href={g.link} className="ml-auto text-sm font-semibold text-brand-700 hover:underline">
                Compare plans →
              </Link>
            </div>
            <div className="space-y-3">
              {g.articles.map((a) => (
                <div key={a.title} className={`rounded-2xl border-2 ${g.color} p-5 flex items-start justify-between gap-4 cursor-default`}>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-1 text-sm leading-snug"
                      dangerouslySetInnerHTML={{ __html: a.title }} />
                    <p className="text-xs text-neutral-500 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: a.desc }} />
                  </div>
                  <span className={`shrink-0 rounded-full text-[10px] font-semibold px-2 py-1 ${g.tagColor}`}>
                    {a.readTime} read
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="rounded-3xl bg-brand-50 border-2 border-brand-200 p-8 text-center">
          <h2 className="font-display text-2xl font-bold text-neutral-900 mb-3">Still Have Questions?</h2>
          <p className="text-neutral-500 mb-5">Our expert advisors are available Mon–Sat, 9am–8pm for personalised guidance.</p>
          <EnquiryButton size="lg" variant="accent">Get Free Expert Advice</EnquiryButton>
        </div>
      </div>
    </>
  );
}
