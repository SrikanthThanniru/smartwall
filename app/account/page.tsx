"use client";

import { useState } from "react";

type Mode = "signin" | "signup";

export default function AccountPage() {
  const [mode, setMode] = useState<Mode>("signin");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="text-center font-display text-3xl font-semibold text-stone-900">
        Account
      </h1>
      <p className="mt-2 text-center text-sm text-stone-600">
        OTP authentication UI—connect to your auth provider and SMS/WhatsApp
        gateway.
      </p>

      <div className="mt-8 flex rounded-full border border-stone-200 bg-white p-1 shadow-sm">
        <button
          type="button"
          className={`flex-1 rounded-full py-2 text-sm font-semibold transition ${
            mode === "signin" ? "bg-stone-900 text-white" : "text-stone-600"
          }`}
          onClick={() => {
            setMode("signin");
            setStep("phone");
          }}
        >
          Sign in
        </button>
        <button
          type="button"
          className={`flex-1 rounded-full py-2 text-sm font-semibold transition ${
            mode === "signup" ? "bg-teal-800 text-white" : "text-stone-600"
          }`}
          onClick={() => {
            setMode("signup");
            setStep("phone");
          }}
        >
          Sign up
        </button>
      </div>

      {step === "phone" ? (
        <form
          className="mt-8 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setStep("otp");
          }}
        >
          <label className="block text-sm font-medium text-stone-800">
            Mobile number
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 …"
              className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-800/40 focus:ring-4 focus:ring-teal-800/10"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-teal-800 py-3 text-sm font-semibold text-white hover:bg-teal-900"
          >
            Send OTP
          </button>
        </form>
      ) : (
        <form
          className="mt-8 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Demo: OTP verified. Hook your session API here.");
          }}
        >
          <p className="text-sm text-stone-600">
            Enter the 6-digit code sent to <span className="font-medium">{phone}</span>
          </p>
          <label className="block text-sm font-medium text-stone-800">
            One-time password
            <input
              required
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              inputMode="numeric"
              maxLength={6}
              placeholder="••••••"
              className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-3 text-center text-2xl tracking-[0.4em] outline-none focus:border-teal-800/40 focus:ring-4 focus:ring-teal-800/10"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-stone-900 py-3 text-sm font-semibold text-white hover:bg-stone-800"
          >
            Verify & continue
          </button>
          <button
            type="button"
            className="w-full text-sm font-semibold text-stone-500 hover:text-teal-900"
            onClick={() => setStep("phone")}
          >
            Change number
          </button>
        </form>
      )}
    </div>
  );
}
