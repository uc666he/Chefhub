"use client";

import { useState, useEffect, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MemberUser } from "@/app/Components/Navbar";

const MEMBER_STORAGE_KEY = "ironpulse_member_v1";

const GOALS = [
  "Strength & Muscle Gain",
  "Fat Loss & Conditioning",
  "Mobility & Core Stability",
] as const;

export default function SignInPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState<string>(GOALS[0]);
  const [currentMember, setCurrentMember] = useState<MemberUser | null>(null);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(MEMBER_STORAGE_KEY);
      if (raw) {
        const parsed: MemberUser = JSON.parse(raw);
        setCurrentMember(parsed);
        setName(parsed.name);
        setPhone(parsed.phone);
        setGoal(parsed.goal || GOALS[0]);
      }
    } catch {
      // Ignore malformed storage
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const memberData: MemberUser = {
      name: name.trim(),
      phone: phone.trim(),
      goal,
    };

    localStorage.setItem(MEMBER_STORAGE_KEY, JSON.stringify(memberData));
    setCurrentMember(memberData);
    setStatusMessage(`Signed in as ${memberData.name}. Your booking form will now auto-fill.`);
  };

  const handleSignOut = () => {
    localStorage.removeItem(MEMBER_STORAGE_KEY);
    setCurrentMember(null);
    setName("");
    setPhone("");
    setGoal(GOALS[0]);
    setStatusMessage("Signed out of member profile.");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800 bg-zinc-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/images/Ir4.jpg"
              alt="IronPulse Fitness Logo"
              className="h-9 w-9 rounded-lg border border-zinc-700 object-cover"
            />
            <span className="text-base font-extrabold tracking-tight text-white sm:text-lg">
              IRON<span className="text-lime-400">PULSE</span>
            </span>
          </Link>

          <Link
            href="/"
            className="rounded-lg border border-zinc-700 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-zinc-500 hover:text-white"
          >
            Back to Studio
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-12 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
          <img
            src="/images/Ir5.jpg"
            alt="IronPulse Studio Wuse II"
            className="h-56 w-full object-cover"
          />
          <div className="p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-lime-400">
              Wuse II Member Access
            </p>
            <h1 className="mt-2 text-2xl font-extrabold text-white">
              Sign in to manage your sessions
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Save your member details once so class bookings, pass selections, and cancellations
              stay linked to your profile on this browser.
            </p>

            {currentMember && (
              <div className="mt-5 rounded-xl border border-lime-400/30 bg-zinc-950 p-4 text-xs">
                <p className="font-semibold text-lime-400">Active Member Session</p>
                <p className="mt-1 text-sm font-bold text-white">{currentMember.name}</p>
                <p className="text-zinc-400">{currentMember.phone}</p>
                <p className="mt-1 text-zinc-300">Goal: {currentMember.goal}</p>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white">Member Sign In</h2>
          <p className="mt-1 text-xs text-zinc-400">
            Enter your details to continue to IronPulse Studio.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Uche Uzowuru"
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-lime-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300">Phone Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0803 000 0000"
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-lime-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300">Primary Fitness Goal</label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-lime-400 focus:outline-none"
              >
                {GOALS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {statusMessage && (
              <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300">
                {statusMessage}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 rounded-lg bg-lime-400 px-4 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-lime-300"
              >
                Save &amp; Continue
              </button>

              <button
                type="button"
                onClick={() => router.push("/")}
                className="rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-zinc-200 hover:border-zinc-500 hover:text-white"
              >
                Go to Studio
              </button>
            </div>

            {currentMember && (
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full rounded-lg border border-zinc-800 py-2 text-xs text-zinc-400 hover:border-red-500/50 hover:text-red-400"
              >
                Sign Out
              </button>
            )}
          </form>
        </div>
      </main>
    </div>
  );
}