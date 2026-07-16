import type { Metadata } from "next";
import { faqs } from "@/data/faqs";
import FAQ from "@/components/sections/FAQ";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

export const metadata: Metadata = {
  title: "FAQs — Frequently Asked Questions | CheckYourPremium",
  description: "Find answers to the most common questions about health, car, term, and investment insurance plans on CheckYourPremium.",
};

const categories: { id: "general" | "health" | "car" | "term" | "investment"; label: string; emoji: string }[] = [
  { id: "general",    label: "General",           emoji: "ℹ️"  },
  { id: "health",     label: "Health Insurance",  emoji: "❤️"  },
  { id: "car",        label: "Car Insurance",     emoji: "🚗"  },
  { id: "term",       label: "Term Insurance",    emoji: "☂️"  },
  { id: "investment", label: "Investment Plans",  emoji: "📈"  },
];

export default function FAQsPage() {
  return (
    <>
      <div className="bg-gradient-to-r from-brand-900 to-brand-700 text-white py-12">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h1 className="font-display text-4xl font-bold mb-3">Frequently Asked Questions</h1>
          <p className="text-blue-200">Everything you need to know about insurance and CheckYourPremium.</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 space-y-10">
        {categories.map((cat) => (
          <FAQ key={cat.id} category={cat.id} title={`${cat.emoji} ${cat.label}`} limit={8} />
        ))}

        <div className="text-center pt-6 border-t border-neutral-200">
          <p className="text-neutral-500 mb-4 text-sm">Didn&apos;t find your answer? Our experts are here to help.</p>
          <EnquiryButton size="lg" variant="accent">Ask an Expert</EnquiryButton>
        </div>
      </div>
    </>
  );
}
