"use client";

import { useState, useEffect } from "react";
import Navbar, { MemberUser } from "@/app/Components/Navbar";
import BookingModal, {
  BookingRecord,
  MODAL_MEMBERSHIP_PLANS,
} from "@/app/Components/BookingModel";
import { FITNESS_CLASSES, FitnessClass } from "@/app/data/classes";

const BOOKINGS_STORAGE_KEY = "ironpulse_bookings_v1";
const MEMBER_STORAGE_KEY = "ironpulse_member_v1";

const PASS_DETAILS = [
  {
    id: "plan-dropin",
    name: "Single Drop-In Pass",
    price: "₦5,000",
    cadence: "per session",
    idealFor: "Visitors & flexible schedules",
    includes: "1 coached group class, locker room & shower access",
  },
  {
    id: "plan-pack10",
    name: "10-Session Flex Pack",
    price: "₦42,000",
    cadence: "valid 60 days",
    idealFor: "Consistent 2–3x/week training",
    includes: "10 class credits across Strength, HIIT & Mobility + priority booking",
  },
  {
    id: "plan-monthly",
    name: "Unlimited Studio Pass",
    price: "₦75,000",
    cadence: "per month",
    idealFor: "Dedicated 4–6x/week members",
    includes: "Unlimited classes + off-peak open gym + monthly 1-on-1 check-in",
  },
];

export default function MembershipsPage() {
  const [classes, setClasses] = useState<FitnessClass[]>(FITNESS_CLASSES);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [member, setMember] = useState<MemberUser | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState(MODAL_MEMBERSHIP_PLANS[0].id);

  useEffect(() => {
    try {
      const rawBookings = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (rawBookings) {
        const saved: BookingRecord[] = JSON.parse(rawBookings);
        setBookings(saved);
        setClasses(
          FITNESS_CLASSES.map((cls) => {
            const bookedCount = saved.filter((b) => b.classId === cls.id).length;
            return { ...cls, spotsLeft: Math.max(0, cls.spotsLeft - bookedCount) };
          })
        );
      }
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

  const handleCreateBooking = (newBooking: Omit<BookingRecord, "id">) => {
    const record: BookingRecord = {
      ...newBooking,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
    const updated = [record, ...bookings];
    setBookings(updated);
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updated));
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
    const updated = bookings.filter((b) => b.id !== bookingId);
    setBookings(updated);
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updated));
    setClasses((prev) =>
      prev.map((item) =>
        item.id === target.classId ? { ...item, spotsLeft: item.spotsLeft + 1 } : item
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

      <main className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid items-center gap-8 border-b border-zinc-800 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-lime-400">
              Memberships
            </p>
            <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
              Membership Plans Built Around Your Goals
            </h1>
            <p className="mt-3 text-sm text-zinc-400 sm:text-base">
              Straightforward Naira pricing with zero sign-up traps. Pick a pass and reserve your
              first session immediately.
            </p>
          </div>

          <div className="lg:col-span-5">
            <img
              src="/images/BR2.jpg"
              alt="IronPulse Wuse II Equipment Floor"
              className="h-52 w-full rounded-2xl border border-zinc-800 object-cover"
            />
          </div>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/40">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-xs uppercase tracking-wider text-zinc-400">
                <th className="px-6 py-4">Pass Option</th>
                <th className="px-6 py-4">Rate</th>
                <th className="px-6 py-4">Best For</th>
                <th className="px-6 py-4">What Is Included</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {PASS_DETAILS.map((pass) => (
                <tr key={pass.id} className="align-middle">
                  <td className="px-6 py-5 font-bold text-white">{pass.name}</td>
                  <td className="px-6 py-5">
                    <span className="text-lg font-extrabold text-lime-400">{pass.price}</span>
                    <span className="block text-xs text-zinc-400">{pass.cadence}</span>
                  </td>
                  <td className="px-6 py-5 text-zinc-300">{pass.idealFor}</td>
                  <td className="px-6 py-5 text-zinc-400">{pass.includes}</td>
                  <td className="px-6 py-5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPlanId(pass.id);
                        setIsModalOpen(true);
                      }}
                      className="rounded-lg bg-lime-400 px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-lime-300"
                    >
                      Select Pass
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        classes={classes}
        selectedClassId={classes[0].id}
        selectedPlanId={selectedPlanId}
        member={member}
        bookings={bookings}
        onCreateBooking={handleCreateBooking}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}