import { AnimatedSection } from "@/components/motion";
import { AnimatedGroup, AnimatedItem } from "@/components/motion/AnimatedGroup";
import { scaleIn } from "@/lib/motion";

const testimonials = [
  { name: "Jitendra Verma", city: "Bhopal", rating: 5, initials: "JV", color: "bg-brand-700", text: "Their recommendation helped me choose the right term insurance plan for my family's future" },
  { name: "Nilesh Jain", city: "Jabalpur", rating: 5, initials: "NJ", color: "bg-emerald-600", text: "Professional guidance, transparent advice, and excellent customer support throughout the process" },
  { name: "Seema Makhijani", city: "Delhi", rating: 5, initials: "SM", color: "bg-amber-600", text: "The claim settlement information was easy to understand and helped me make a confident decision" },
  { name: "Gaurang N", city: "Ujjain", rating: 5, initials: "GN", color: "bg-rose-600", text: "Finally found a platform that compares plans transparently without endless marketing calls" },
];

export default function Testimonials() {
  return (
    <section className="py-14 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4">
        <AnimatedSection as="div" className="mb-8">
          <h2 className="font-display text-3xl font-bold text-neutral-900 mb-1">
            Real Customers, Real Trust
          </h2>
          <div className="w-12 h-1 bg-accent-500 rounded-full mt-2" />
          <p className="text-neutral-500 text-sm leading-relaxed mt-3">
            From plan selection to claim doubts, get clear answers and expert guidance—whenever you need it.
          </p>
        </AnimatedSection>

        <AnimatedGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5" stagger={0.08}>
          {testimonials.map((t) => (
            <AnimatedItem key={t.name} variants={scaleIn}>
              <div className="rounded-2xl bg-white border border-neutral-200 p-5 flex flex-col h-full">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed flex-1 mb-4">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">{t.name}</p>
                    <p className="text-xs text-neutral-400">{t.city}</p>
                  </div>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedGroup>
      </div>
    </section>
  );
}
