"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";

const BLOCKED_DOMAINS = [
  "tempmail.com", "yopmail.com", "guerrillamail.com", "10minutemail.com", 
  "mailinator.com", "dispostable.com", "temp-mail.org", "trashmail.com"
];

export default function AuthModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [mode, setMode] = useState<"login" | "register" | "verify">("login");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Form State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");

  if (!isOpen) return null;

  const handleAuthError = (err: any) => {
    setErrorMsg(err.message || "An unexpected error occurred.");
    setStatus("error");
  };

  const isEmailValid = (emailStr: string) => {
    const domain = emailStr.split("@")[1]?.toLowerCase();
    if (domain && BLOCKED_DOMAINS.includes(domain)) {
      return false;
    }
    return true;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmailValid(email)) {
      handleAuthError({ message: "Please use a valid personal or work email address. Temporary emails are not allowed." });
      return;
    }
    
    setStatus("loading");
    setErrorMsg("");

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          mobile_no: mobile,
        },
      },
    });

    if (error) {
      handleAuthError(error);
    } else {
      // Signup success, move to OTP verification
      setMode("verify");
      setStatus("idle");
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      handleAuthError(error);
    } else {
      setStatus("idle");
      onClose(); // Success, close modal
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    // 'signup' type is used to verify the email after sign up
    const { error } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: "signup",
    });

    if (error) {
      handleAuthError(error);
    } else {
      setStatus("idle");
      onClose();
    }
  };

  const resetForm = () => {
    setErrorMsg("");
    setStatus("idle");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
          />
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
            <m.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden pointer-events-auto"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-neutral-900">
                    {mode === "login" ? "Welcome Back" : mode === "register" ? "Create Account" : "Verify Email"}
                  </h2>
                  <button onClick={onClose} className="p-2 text-neutral-400 hover:text-neutral-700 rounded-full hover:bg-neutral-100 -mr-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* --- VERIFY MODE --- */}
                {mode === "verify" && (
                  <div className="text-center">
                    <p className="text-sm text-neutral-500 mb-6">
                      We sent a 6-digit verification code to <br/><span className="font-semibold text-neutral-800">{email}</span>
                    </p>
                    <form onSubmit={handleVerifyOtp} className="space-y-4">
                      <input
                        required
                        type="text"
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-brand-500 outline-none transition-all text-center text-lg tracking-[0.5em] font-mono"
                        placeholder="000000"
                      />
                      {status === "error" && <p className="text-red-500 text-xs text-left">{errorMsg}</p>}
                      <button
                        type="submit"
                        disabled={status === "loading" || otp.length !== 6}
                        className="w-full py-3 rounded-lg bg-brand-700 text-white font-bold hover:bg-brand-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {status === "loading" ? "Verifying..." : "Verify Account"}
                      </button>
                      <button
                        type="button"
                        onClick={() => { setMode("register"); resetForm(); }}
                        className="text-xs text-brand-600 font-medium hover:underline mt-4 block w-full"
                      >
                        Back to Registration
                      </button>
                    </form>
                  </div>
                )}

                {/* --- LOGIN MODE --- */}
                {mode === "login" && (
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">Email Address</label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">Password</label>
                      <input
                        required
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
                        placeholder="••••••••"
                      />
                    </div>
                    {status === "error" && <p className="text-red-500 text-xs">{errorMsg}</p>}
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full py-3 rounded-lg bg-brand-700 text-white font-bold hover:bg-brand-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {status === "loading" ? "Signing In..." : "Sign In"}
                    </button>
                    <p className="text-center text-sm text-neutral-500 mt-4">
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => { setMode("register"); resetForm(); }}
                        className="text-brand-600 font-bold hover:underline"
                      >
                        Register
                      </button>
                    </p>
                  </form>
                )}

                {/* --- REGISTER MODE --- */}
                {mode === "register" && (
                  <form onSubmit={handleRegister} className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">Full Name</label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">Mobile Number</label>
                      <input
                        required
                        type="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
                        placeholder="9876543210"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">Email Address</label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">Password</label>
                      <input
                        required
                        type="password"
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
                        placeholder="Min 6 characters"
                      />
                    </div>
                    {status === "error" && <p className="text-red-500 text-xs">{errorMsg}</p>}
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full py-3 mt-2 rounded-lg bg-brand-700 text-white font-bold hover:bg-brand-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {status === "loading" ? "Creating Account..." : "Register"}
                    </button>
                    <p className="text-center text-sm text-neutral-500 mt-4">
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => { setMode("login"); resetForm(); }}
                        className="text-brand-600 font-bold hover:underline"
                      >
                        Sign In
                      </button>
                    </p>
                  </form>
                )}

              </div>
            </m.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
