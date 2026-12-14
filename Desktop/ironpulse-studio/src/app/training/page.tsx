"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar, { MemberUser } from "@/app/Components/Navbar";
import { BookingRecord } from "@/app/Components/BookingModel";

const BOOKINGS_STORAGE_KEY = "ironpulse_bookings_v1";
const MEMBER_STORAGE_KEY = "ironpulse_member_v1";

const TRAINING_PILLARS = [
  {
    number: "01",
    title: "Expert Coaching That Gets Results",
    description:
      "Our certified trainers create structured blocks tailored to your goals, ensuring every session is effective, safe, and measurable.",
  },
  {
    number: "02",
    title: "Programs For Every Fitness Level",
    description:
      "Whether you are just starting out or pushing peak conditioning, our movements scale cleanly to your current experience.",
  },
  {
    number: "03",
    title: "Balanced Weekly Programming",
    description:
      "Heavy compound lifts, metabolic intervals, and mobility decompression work together so you build strength without burnout.",
  },
];

export default function TrainingPage() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [member, setMember] = useState<MemberUser | null>(null);

  useEffect(() => {
    try {
      const rawBookings = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (rawBookings) setBookings(JSON.parse(rawBookings));
      const rawMember = localStorage.getItem(MEMBER_STORAGE_KEY);
      if (rawMember) setMember(JSON.parse(rawMember));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem(MEMBER_STORAGE_KEY);
    setMember(null);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar
        bookingCount={bookings.length}
        member={member}
        onSignOut={handleSignOut}
      />

      <main className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
            <img
              src="/images/BR4.jpg"
              alt="Why Join IronPulse Fitness overview"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-lime-400">
            Training Philosophy
          </p>
          <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
            Why Choose IronPulse Fitness
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            We do not just help you break a sweat—we help you build a stronger, healthier
            lifestyle with expert guidance, smarter systems, and real accountability.
          </p>

          <div className="mt-8 space-y-6">
            {TRAINING_PILLARS.map((item) => (
              <div
                key={item.number}
                className="flex gap-4 border-b border-zinc-800 pb-6 last:border-b-0 last:pb-0"
              >
                <span className="font-mono text-lg font-extrabold text-lime-400">
                  {item.number}
                </span>
                <div>
                  <h2 className="text-base font-bold text-white">{item.title}</h2>
                  <p className="mt-1 text-sm text-zinc-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-block rounded-lg bg-lime-400 px-5 py-3 text-sm font-bold text-zinc-950 transition hover:bg-lime-300"
            >
              Browse Daily Classes
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}