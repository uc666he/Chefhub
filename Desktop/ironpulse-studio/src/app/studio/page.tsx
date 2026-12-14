"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar, { MemberUser } from "@/app/Components/Navbar";
import { BookingRecord } from "@/app/Components/BookingModel";

const BOOKINGS_STORAGE_KEY = "ironpulse_bookings_v1";
const MEMBER_STORAGE_KEY = "ironpulse_member_v1";

const STUDIO_ZONES = [
  {
    id: "main-floor",
    label: "Main Floor",
    title: "Wuse II Architectural Training Floor",
    hours: "Mon–Sat • Morning (06:00–10:00) & Evening (16:30–20:30)",
    description:
      "Spacious wood-and-turf layout in the heart of Wuse II with dedicated cardio rows, lifting stations, and clean locker amenities.",
    image: "/images/BR1.jpg",
  },
  {
    id: "equipment-bay",
    label: "Strength Bay",
    title: "Benches, Racks & Free Weights",
    hours: "Mon–Sat • Small-Group & Open Recovery Hours",
    description:
      "Full dumbbell racks, adjustable benches, cable stations, and barbells organized so you never waste time waiting for gear.",
    image: "/images/BR2.jpg",
  },
  {
    id: "coaching-deck",
    label: "Coaching Deck",
    title: "1-on-1 Form & Movement Support",
    hours: "Mon–Sat • Included With Every Session",
    description:
      "Dedicated coaching attention capped at 12 athletes per session to keep form sharp and progression steady.",
    image: "/images/BR3.jpg",
  },
] as const;

export default function StudioPage() {
  const [selectedId, setSelectedId] = useState<(typeof STUDIO_ZONES)[number]["id"]>("main-floor");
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

  const activeZone = STUDIO_ZONES.find((z) => z.id === selectedId) || STUDIO_ZONES[0];

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar
        bookingCount={bookings.length}
        member={member}
        onSignOut={handleSignOut}
      />

      <main className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-lime-400">
              Abuja Studio
            </p>
            <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
              Wuse II, Abuja
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {STUDIO_ZONES.map((zone) => {
              const active = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedId(zone.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-lime-400 text-zinc-950"
                      : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                  }`}
                >
                  {zone.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <img
              src={activeZone.image}
              alt={activeZone.title}
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-lime-400">
                {activeZone.label}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white">{activeZone.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {activeZone.description}
              </p>
              <p className="mt-6 border-t border-zinc-800 pt-4 text-xs text-zinc-400">
                {activeZone.hours}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/signin"
                className="rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-lime-400 hover:text-lime-400 sm:text-sm"
              >
                Member Sign In
              </Link>
              <Link
                href="/"
                className="rounded-lg bg-lime-400 px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-lime-300 sm:text-sm"
              >
                View Class Schedule
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}