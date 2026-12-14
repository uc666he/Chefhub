"use client";

import { useState, useEffect } from "react";
import Navbar, { MemberUser } from "@/app/Components/Navbar";
import ClassSchedule from "@/app/Components/ClassSchedule";
import BookingModal, { BookingRecord } from "@/app/Components/BookingModel";
import { FITNESS_CLASSES, FitnessClass } from "@/app/data/classes";

const BOOKINGS_STORAGE_KEY = "ironpulse_bookings_v1";
const MEMBER_STORAGE_KEY = "ironpulse_member_v1";

export default function Home() {
  const [classes, setClasses] = useState<FitnessClass[]>(FITNESS_CLASSES);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [member, setMember] = useState<MemberUser | null>(null);
  const [hasLoadedStorage, setHasLoadedStorage] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedClassId, setSelectedClassId] = useState<string>(FITNESS_CLASSES[0].id);

  useEffect(() => {
    try {
      const rawBookings = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (rawBookings) {
        const saved: BookingRecord[] = JSON.parse(rawBookings);
        setBookings(saved);
        setClasses(
          FITNESS_CLASSES.map((cls) => {
            const bookedCount = saved.filter((b) => b.classId === cls.id).length;
            return {
              ...cls,
              spotsLeft: Math.max(0, cls.spotsLeft - bookedCount),
            };
          })
        );
      }

      const rawMember = localStorage.getItem(MEMBER_STORAGE_KEY);
      if (rawMember) {
        setMember(JSON.parse(rawMember));
      }
    } catch {
      // Ignore malformed localStorage entries
    } finally {
      setHasLoadedStorage(true);
    }
  }, []);

  useEffect(() => {
    if (!hasLoadedStorage) return;
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings, hasLoadedStorage]);

  const handleSignOut = () => {
    localStorage.removeItem(MEMBER_STORAGE_KEY);
    setMember(null);
  };

  const handleOpenForClass = (fitnessClass: FitnessClass) => {
    setSelectedClassId(fitnessClass.id);
    setIsModalOpen(true);
  };

  const handleCreateBooking = (newBooking: Omit<BookingRecord, "id">) => {
    const record: BookingRecord = {
      ...newBooking,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };

    setBookings((prev) => [record, ...prev]);
    setClasses((prev) =>
      prev.map((item) =>
        item.id === newBooking.classId && item.spotsLeft > 0
          ? { ...item, spotsLeft: item.spotsLeft - 1 }
          : item
      )
    );
  };

  const handleCancelBooking = (bookingId: string) => {
    const target = bookings.find((b) => b.id === bookingId);
    if (!target) return;

    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    setClasses((prev) =>
      prev.map((item) =>
        item.id === target.classId
          ? { ...item, spotsLeft: item.spotsLeft + 1 }
          : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar
        bookingCount={bookings.length}
        member={member}
        onOpenBooking={() => setIsModalOpen(true)}
        onSignOut={handleSignOut}
      />

      <main>
        <section className="relative overflow-hidden border-b border-zinc-800 bg-zinc-950 py-20 text-white sm:py-28">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25"
            style={{ backgroundImage: "url('/images/Ir5.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/60" />

          <div className="relative mx-auto max-w-6xl px-4">
            <p className="mb-4 inline-block rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-400">
              Wuse II, Abuja • Small-Group Coaching
            </p>

            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
              Stop planning. <span className="text-lime-400">Start lifting.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base text-zinc-300 sm:text-lg">
              Structured morning and evening strength, HIIT, and mobility sessions led by
              certified coaches. Reserve a spot in seconds and track your upcoming bookings.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedClassId(classes[0]?.id ?? "");
                  setIsModalOpen(true);
                }}
                className="rounded-lg bg-lime-400 px-6 py-3 text-sm font-bold text-zinc-950 transition hover:bg-lime-300"
              >
                Reserve a Spot
              </button>
              <a
                href="#classes"
                className="rounded-lg border border-zinc-700 bg-zinc-900/70 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-500 hover:text-white"
              >
                View Schedule
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-zinc-800/90 pt-6">
              <div>
                <p className="text-2xl font-extrabold text-white">18+</p>
                <p className="text-xs text-zinc-400">Weekly Sessions</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-lime-400">₦4,000</p>
                <p className="text-xs text-zinc-400">Drop-Ins From</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white">Max 12</p>
                <p className="text-xs text-zinc-400">Members Per Class</p>
              </div>
            </div>
          </div>
        </section>

        <ClassSchedule classes={classes} onBookClass={handleOpenForClass} />
      </main>

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        classes={classes}
        selectedClassId={selectedClassId}
        member={member}
        bookings={bookings}
        onCreateBooking={handleCreateBooking}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}