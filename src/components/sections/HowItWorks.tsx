const steps = [
  {
    step: "01",
    title: "Share Your Details",
    desc: "Tell us a little about yourself — age, coverage need, and city. Takes 2 minutes.",
    color: "bg-brand-50 text-brand-700",
  },
  {
    step: "02",
    title: "Compare Plans",
    desc: "Instantly see plans from 20+ insurers sorted by premium, features, and claim ratio.",
    color: "bg-green-50 text-green-700",
  },
  {
    step: "03",
    title: "Choose the Best",
    desc: "Pick the plan that fits your needs and budget. Add to cart or talk to an expert.",
    color: "bg-amber-50 text-amber-700",
  },
  {
    step: "04",
    title: "Easy Claims Support",
    desc: "Our dedicated claims team helps you through the entire process — fast and hassle-free.",
    color: "bg-rose-50 text-rose-700",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-neutral-900 mb-3">
            How It Works
          </h2>
          <p className="text-neutral-500 max-w-lg mx-auto">
            Getting the best insurance has never been simpler. Here&apos;s how it works in 4 easy steps.
          </p>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-neutral-200" aria-hidden />

          {steps.map((s) => (
            <div key={s.step} className="relative flex flex-col items-center text-center">
              <div className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full text-lg font-bold border-2 border-white shadow-md mb-4 ${s.color}`}>
                {s.step}
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">{s.title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
