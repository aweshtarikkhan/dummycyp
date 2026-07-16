import { siteConfig } from "@/lib/siteConfig";
import { AnimatedSection } from "@/components/motion";
import { AnimatedGroup, AnimatedItem } from "@/components/motion/AnimatedGroup";
import { slideInLeft, scaleIn } from "@/lib/motion";

export default function SupportSection() {
  return (
    <section className="py-14 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          <AnimatedSection as="div" variants={slideInLeft}>
            <h2 className="font-display text-3xl font-bold text-neutral-900 mb-2">Support, Simplified</h2>
            <div className="w-12 h-1 bg-accent-500 rounded-full mb-4" />
            <p className="text-neutral-500 text-sm leading-relaxed mb-6">
              From plan selection to claim doubts, get clear answers and expert guidance—whenever you need it.
            </p>

            <div className="space-y-3">
              {[
                { href: `mailto:${siteConfig.email}`, icon: "📧", label: "Email Support", value: siteConfig.email, hover: "hover:border-brand-300" },
                { href: `https://wa.me/${siteConfig.whatsapp}`, icon: "💬", label: "WhatsApp Support", value: "Chat with us instantly", hover: "hover:border-[#25D366]", external: true },
              ].map((item) => (
                <a key={item.href} href={item.href} target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={`flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-4 ${item.hover} hover:shadow-sm transition-all group`}>
                  <div className="w-11 h-11 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-center text-xl shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-neutral-400 font-medium">{item.label}</p>
                    <p className="text-sm font-semibold text-neutral-800 group-hover:text-brand-700 transition-colors">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedGroup className="grid grid-cols-2 gap-4" stagger={0.08}>
            {[
              { icon: "⚡", title: "<2 min",      sub: "Average response time",  bg: "bg-brand-50  border-brand-200"  },
              { icon: "🌟", title: "4.8 / 5",     sub: "Customer satisfaction",  bg: "bg-amber-50  border-amber-200"  },
              { icon: "🎧", title: "6 Days/Week", sub: "Support availability",   bg: "bg-green-50  border-green-200"  },
              { icon: "🤝", title: "100% Free",   sub: "No charge for advice",   bg: "bg-accent-50 border-accent-200" },
            ].map((s) => (
              <AnimatedItem key={s.title} variants={scaleIn}>
                <div className={`rounded-2xl border-2 ${s.bg} p-5 flex flex-col items-center text-center`}>
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <p className="font-display text-xl font-extrabold text-neutral-900 mb-0.5">{s.title}</p>
                  <p className="text-xs text-neutral-500">{s.sub}</p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedGroup>

        </div>
      </div>
    </section>
  );
}
