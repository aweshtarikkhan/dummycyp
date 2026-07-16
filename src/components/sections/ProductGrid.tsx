import Link from "next/link";

const products = [
  {
    href: "/health-insurance",
    label: "Health Insurance",
    desc: "Protect your family from medical expenses with cashless hospitalisation cover.",
    from: "₹892",
    color: "bg-rose-50 text-rose-600 border-rose-100",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    href: "/car-insurance",
    label: "Car Insurance",
    desc: "Comprehensive and third-party car cover from top insurers at best premiums.",
    from: "₹2,400",
    color: "bg-blue-50 text-blue-600 border-blue-100",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    href: "/term-insurance",
    label: "Term Insurance",
    desc: "Get ₹1 crore life cover starting at just ₹732/month for your family's security.",
    from: "₹732",
    color: "bg-green-50 text-green-600 border-green-100",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    href: "/investment",
    label: "Investment Plans",
    desc: "Grow your wealth with market-linked ULIPs or guaranteed return plans.",
    from: "₹2,000/mo",
    color: "bg-amber-50 text-amber-600 border-amber-100",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

export default function ProductGrid() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold text-neutral-900 mb-3">
            Insurance for Every Need
          </h2>
          <p className="text-neutral-500 max-w-xl mx-auto">
            Compare plans from 20+ insurers and find the perfect coverage at the best price.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group rounded-2xl border border-neutral-200 bg-white p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl border mb-4 ${p.color}`}>
                {p.icon}
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1.5 group-hover:text-brand-700 transition-colors">
                {p.label}
              </h3>
              <p className="text-sm text-neutral-500 mb-4 leading-relaxed">{p.desc}</p>
              <p className="text-xs text-neutral-400">
                Starting from <strong className="text-neutral-700">{p.from}/mo</strong>
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
