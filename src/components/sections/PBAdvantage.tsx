import { AnimatedSection } from "@/components/motion";
import { AnimatedGroup, AnimatedItem } from "@/components/motion/AnimatedGroup";
import { scaleIn } from "@/lib/motion";

const advantages = [
  { emoji: "💰", title: "Best Price Guaranteed",   desc: "We compare premiums across 20+ insurers so you always get the lowest rate.",              bg: "bg-blue-50"   },
  { emoji: "⚖️", title: "Unbiased Advice",         desc: "We show all plans — not just the highest commission ones. Your interest, always.",         bg: "bg-green-50"  },
  { emoji: "✅", title: "100% Reliable",            desc: "IRDAI licensed web aggregator. All plans listed are from IRDAI-approved insurers.",       bg: "bg-amber-50"  },
  { emoji: "🤝", title: "Claims Support",           desc: "Dedicated claims advisors guide you from filing to settlement — we stay with you.",       bg: "bg-purple-50" },
  { emoji: "🎧", title: "Happy to Help",            desc: "Expert advisors available Mon–Sat, 9am–8pm. WhatsApp, call, or email anytime.",           bg: "bg-rose-50"   },
];

export default function PBAdvantage() {
  return (
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        <AnimatedSection as="div" className="mb-4 max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-neutral-900 mb-3">The Smarter Way to Buy Insurance</h2>
          <p className="text-neutral-500 text-sm leading-relaxed">
            Skip endless research. Compare policies, check premiums, and find the best value plan—all in just a few clicks.
          </p>
          <a href="#" className="text-sm font-semibold text-brand-700 hover:underline mt-2 inline-block">Know More →</a>
        </AnimatedSection>

        <AnimatedGroup className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-8" stagger={0.07}>
          {advantages.map((a) => (
            <AnimatedItem key={a.title} variants={scaleIn}>
              <div className={`rounded-2xl ${a.bg} p-5 flex flex-col items-center text-center h-full`}>
                <div className="text-4xl mb-3">{a.emoji}</div>
                <h3 className="font-semibold text-neutral-900 text-sm mb-1.5 leading-tight">{a.title}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">{a.desc}</p>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedGroup>
      </div>
    </section>
  );
}
