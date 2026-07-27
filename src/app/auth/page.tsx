"use client";

import React, { useState, Suspense } from "react";
import { createClient } from "@/lib/supabase/client";
import { Loader2, Mail, ArrowRight, ShieldCheck } from "lucide-react";
import { useSearchParams } from "next/navigation";

function AuthForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/";
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setErrorMsg("");

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/api/auth/callback?next=${encodeURIComponent(next)}`,
        },
      });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setSent(true);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-emerald-950/20 backdrop-blur-md border border-emerald-900/40 rounded-3xl p-8 space-y-8 relative z-10">
      {/* Brand logo */}
      <div className="text-center space-y-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logob.png" alt="FarmHour Logo" className="h-12 mx-auto object-contain rounded-md" />
        <h2 className="font-heading text-lg font-extrabold uppercase tracking-widest text-white mt-4">
          Welcome to FarmHour
        </h2>
        <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
          Premium hydroponic microgreens delivered to your door
        </p>
      </div>

      {sent ? (
        <div className="text-center space-y-6 py-4">
          <div className="w-14 h-14 bg-brand-primary/10 border border-brand-primary/20 rounded-full flex items-center justify-center mx-auto text-brand-primary">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-white">
              Check Your Inbox
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              We sent a secure magic login link to <strong>{email}</strong>. Click the link to complete your login session.
            </p>
          </div>
          <button
            onClick={() => setSent(false)}
            className="text-xs font-bold text-brand-primary hover:underline"
          >
            Enter a different email address
          </button>
        </div>
      ) : (
        <form onSubmit={handleSendOtp} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">
              Sign in with email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950/60 border border-emerald-900/40 rounded-xl px-12 py-3.5 text-xs text-white placeholder-slate-500 font-semibold focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
              />
            </div>
          </div>

          {errorMsg && (
            <p className="text-rose-400 text-[10px] font-bold text-center bg-rose-950/10 border border-rose-900/20 py-2.5 rounded-xl">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-brand-primary hover:bg-[#06180f] text-white text-xs font-heading font-extrabold uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin text-white" />
            ) : (
              <>
                Send Magic Link <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-[#07160c] text-slate-100 flex items-center justify-center p-6 font-body relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-brand-primary/10 blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-emerald-800/10 blur-[120px]" />

      <Suspense fallback={
        <div className="flex items-center justify-center text-white p-8">
          <Loader2 className="w-8 h-8 animate-spin text-brand-primary" />
        </div>
      }>
        <AuthForm />
      </Suspense>
    </div>
  );
}
