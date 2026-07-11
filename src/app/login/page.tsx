"use client";

import { FormEvent, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getFirebaseAuth, RecaptchaVerifier, signInWithPhoneNumber, type ConfirmationResult } from "@/lib/firebase";

declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
  }
}

export default function LoginPage() {
  const router = useRouter();
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const cleanPhone = useMemo(() => phone.replace(/\D/g, ""), [phone]);
  const fullPhone = useMemo(() => `${countryCode}${cleanPhone}`, [countryCode, cleanPhone]);
  const canSendOtp = useMemo(() => /^\+[1-9]\d{7,14}$/.test(fullPhone), [fullPhone]);

  async function sendOtp(e: FormEvent) {
    e.preventDefault();
    if (!canSendOtp) {
      setStatus("Please enter a valid mobile number.");
      return;
    }

    try {
      setLoading(true);
      setStatus("");
      const auth = getFirebaseAuth();

      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
          size: "normal",
        });
      }

      const result = await signInWithPhoneNumber(auth, fullPhone, window.recaptchaVerifier);
      setConfirmation(result);
      setStatus("OTP sent successfully.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Failed to send OTP.");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(e: FormEvent) {
    e.preventDefault();
    if (!confirmation) return;

    try {
      setLoading(true);
      setStatus("");
      const userCredential = await confirmation.confirm(otp);
      const idToken = await userCredential.user.getIdToken();

      const response = await fetch("/api/auth/student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken, name }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Could not complete login.");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-white/15 bg-slate-900/80 p-7 shadow-2xl shadow-blue-950/40 backdrop-blur-xl">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <Link href="/">
            <Image src="/assets/artifex-logo.png" alt="Artifex" width={96} height={96} className="rounded-2xl" />
          </Link>
          <h1 className="text-2xl font-semibold text-white">Student OTP Login</h1>
          <p className="text-sm text-slate-300">Secure sign-in to your Artifex dashboard.</p>
        </div>

        <form onSubmit={sendOtp} className="space-y-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-white/15 bg-slate-800 px-4 py-3 text-sm text-white outline-none focus:border-blue-400"
          />
          <div className="grid grid-cols-3 gap-2">
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="rounded-xl border border-white/15 bg-slate-800 px-3 py-3 text-sm text-white outline-none focus:border-blue-400"
            >
              <option value="+91">+91</option>
              <option value="+1">+1</option>
              <option value="+44">+44</option>
              <option value="+61">+61</option>
              <option value="+971">+971</option>
            </select>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Mobile number"
              className="col-span-2 w-full rounded-xl border border-white/15 bg-slate-800 px-4 py-3 text-sm text-white outline-none focus:border-blue-400"
              inputMode="numeric"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </form>

        <div id="recaptcha-container" className="mt-4" />

        <form onSubmit={verifyOtp} className="mt-5 space-y-3">
          <input
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full rounded-xl border border-white/15 bg-slate-800 px-4 py-3 text-sm text-white outline-none focus:border-purple-400"
          />
          <button
            type="submit"
            disabled={!confirmation || loading}
            className="w-full rounded-xl bg-purple-600 px-4 py-3 text-sm font-medium text-white hover:bg-purple-500 disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        {status ? <p className="mt-4 text-center text-sm text-slate-300">{status}</p> : null}

        <div className="mt-6 text-center text-xs text-slate-400">
          <Link href="/admin/login" className="hover:text-white">
            Admin login
          </Link>
        </div>
      </div>
    </div>
  );
}
