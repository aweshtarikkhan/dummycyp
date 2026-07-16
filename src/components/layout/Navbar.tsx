"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";
import EnquiryButton from "@/components/enquiry/EnquiryButton";
import BookCallModal from "@/components/enquiry/BookCallModal";
import AuthModal from "@/components/auth/AuthModal";
import { supabase } from "@/lib/supabase";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookCallOpen, setBookCallOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    async function getProfile(userId: string) {
      const { data } = await supabase.from('profiles').select('*').eq('id', userId).single();
      setProfile(data);
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) getProfile(session.user.id);
      else setProfile(null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) getProfile(session.user.id);
      else setProfile(null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <m.header
        className="sticky top-0 z-40 w-full bg-white"
        animate={{ boxShadow: scrolled ? "0 2px 12px rgba(0,0,0,0.1)" : "none" }}
        transition={{ ease: EASE_OUT, duration: 0.25 }}
      >
        {/* Top bar — logo + contact + CTA */}
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src={siteConfig.logoPath}
              alt="CheckYourPremium logo"
              width={180}
              height={48}
              priority
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop right side */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setBookCallOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-700 text-white text-sm font-bold hover:bg-brand-800 transition-colors shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
              </svg>
              Book a Call
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                {profile?.role && ["super_admin", "advisor", "content_manager"].includes(profile.role) && (
                  <Link href="/admin" className="px-3 py-1.5 text-xs font-bold bg-slate-800 text-white rounded-md hover:bg-slate-900 transition-colors">
                    Admin
                  </Link>
                )}
                <Link 
                  href="/dashboard"
                  title="Dashboard Profile"
                  className="p-1.5 text-neutral-500 hover:text-brand-700 hover:bg-brand-50 rounded-full transition-colors flex items-center justify-center"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </Link>
                <button 
                  onClick={() => supabase.auth.signOut()}
                  title="Sign out"
                  className="p-1.5 text-neutral-500 hover:text-brand-700 hover:bg-brand-50 rounded-full transition-colors flex items-center justify-center"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthOpen(true)}
                title="Login / Register"
                className="p-1.5 text-neutral-500 hover:text-brand-700 hover:bg-brand-50 rounded-full transition-colors flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-neutral-100 transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <svg className="w-5 h-5 text-neutral-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Category nav bar */}
        <nav className="hidden md:block bg-[#286db5]" aria-label="Product categories">
          <div className="mx-auto flex max-w-7xl items-center justify-center px-4 gap-2 md:gap-8 lg:gap-12">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "py-3 text-[15px] font-medium transition-colors border-b-[3px] whitespace-nowrap text-white",
                  pathname === item.href || pathname.startsWith(item.href + "/") || pathname.startsWith(item.href.split("?")[0] + "/")
                    ? "border-white"
                    : "border-transparent hover:border-white/50"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </m.header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <BookCallModal isOpen={bookCallOpen} onClose={() => setBookCallOpen(false)} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
