import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";

const FacebookIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.848L.057 23.816a.5.5 0 00.61.637l6.126-1.456A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.89 0-3.668-.516-5.19-1.417l-.371-.22-3.843.914.974-3.737-.24-.385A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0d1b2a] text-neutral-300">

      {/* ── Top brand strip ──────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-8 border-b border-neutral-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-start">

          {/* Col 1 — Logo + tagline + address */}
          <div className="flex flex-col gap-5">
            {/* Logo */}
            <Link href="/" className="inline-block">
              <Image
                src={siteConfig.logoPath}
                alt="CheckYourPremium"
                width={200}
                height={54}
                className="h-11 w-auto object-contain brightness-0 invert"
              />
            </Link>

          </div>

          {/* Col 2 — Contact */}
          <div className="flex flex-col gap-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">Contact Us</p>
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-3 rounded-xl border border-neutral-700 bg-neutral-800/60 px-4 py-3 text-sm font-medium text-neutral-200 hover:border-neutral-500 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4 text-accent-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
              </svg>
              <div>
                <p className="text-[10px] text-neutral-500 leading-none mb-0.5">Helpline (Mon–Sat 9am–8pm)</p>
                <p>{siteConfig.phoneDisplay}</p>
              </div>
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl bg-[#1a3d2b] border border-[#25D366]/30 px-4 py-3 text-sm font-medium text-[#25D366] hover:bg-[#1e4a33] transition-colors"
            >
              <WhatsAppIcon />
              <div>
                <p className="text-[10px] text-[#25D366]/60 leading-none mb-0.5">Chat support</p>
                <p>WhatsApp Us</p>
              </div>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 rounded-xl border border-neutral-700 bg-neutral-800/60 px-4 py-3 text-sm font-medium text-neutral-200 hover:border-neutral-500 transition-colors"
            >
              <svg className="w-4 h-4 text-brand-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <div>
                <p className="text-[10px] text-neutral-500 leading-none mb-0.5">Email support</p>
                <p className="truncate">{siteConfig.email}</p>
              </div>
            </a>

            {/* Address block */}
            <div className="flex items-start gap-3 bg-neutral-800/60 rounded-xl px-4 py-3.5 border border-neutral-700/50">
              <svg className="w-4 h-4 mt-0.5 shrink-0 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <p className="text-xs text-neutral-400 leading-relaxed">{siteConfig.address}</p>
            </div>
          </div>

          {/* Col 3 — Social + IRDAI badge */}
          <div className="flex flex-col gap-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">Follow Us</p>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-[#1877F2]/15 border border-[#1877F2]/30 px-4 py-2.5 text-sm font-semibold text-[#5b9aef] hover:bg-[#1877F2]/25 transition-colors"
              >
                <FacebookIcon /> Facebook
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-pink-900/20 border border-pink-500/30 px-4 py-2.5 text-sm font-semibold text-pink-400 hover:bg-pink-900/30 transition-colors"
              >
                <InstagramIcon /> Instagram
              </a>
            </div>

            {/* IRDAI badge */}
            <div className="flex items-center gap-3 rounded-xl border border-accent-600/40 bg-accent-500/10 px-4 py-3.5">
              <span className="text-2xl leading-none">📋</span>
              <div>
                <p className="text-xs font-bold text-accent-400">IRDAI Registered</p>
                <p className="text-[11px] text-neutral-500 mt-0.5">{siteConfig.irdaiReg}</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Link grid — 5 columns ─────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-8 gap-y-8">
        {[
          { heading: "Insurance",    links: siteConfig.footerLinks.products     },
          { heading: "Calculators",  links: siteConfig.footerLinks.calculators  },
          { heading: "Resources",    links: siteConfig.footerLinks.resources    },
          { heading: "Company",      links: siteConfig.footerLinks.company      },
          { heading: "Legal",        links: siteConfig.footerLinks.legal        },
        ].map((col) => (
          <div key={col.heading}>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-widest text-neutral-500">{col.heading}</p>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-neutral-400 hover:text-white transition-colors leading-relaxed">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* ── IRDAI disclaimer ──────────────────────────────────────────── */}
      <div className="border-t border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <p className="text-xs text-neutral-500 leading-relaxed">
            <strong className="text-neutral-400">Disclaimer</strong> - Insurance is the subject matter of solicitation. Visitors are hereby informed that their information submitted on the website may be shared with partner insurers.
          </p>
        </div>
      </div>

      {/* ── Bottom bar ────────────────────────────────────────────────── */}
      <div className="border-t border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-600">
          <p>© {year} CheckYourPremium. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy"    className="hover:text-neutral-300 transition-colors">Privacy</Link>
            <Link href="/terms"      className="hover:text-neutral-300 transition-colors">Terms</Link>
            <Link href="/grievance"  className="hover:text-neutral-300 transition-colors">Grievance</Link>
            <a href={`mailto:${siteConfig.email}`} className="hover:text-neutral-300 transition-colors hidden sm:inline">
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>

    </footer>
  );
}
