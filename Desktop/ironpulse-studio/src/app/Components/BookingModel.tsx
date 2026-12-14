"use client";

import { useState, useEffect, FormEvent } from "react";
import Link from "next/link";
import { FitnessClass } from "@/app/data/classes";
import { MemberUser } from "@/app/Components/Navbar";

export interface BookingRecord {
  id: string;
  classId: string;
  classTitle: string;
  timeSlot: string;
  planName: string;
  memberName: string;
  phone: string;
  date: string;
}

export interface ModalMembershipPlan {
  id: string;
  name: string;
  priceNaira: number;
  billingLabel: string;
}

export const MODAL_MEMBERSHIP_PLANS: ModalMembershipPlan[] = [
  {
    id: "plan-dropin",
    name: "Single Drop-In Pass",
    priceNaira: 5000,
    billingLabel: "per session",
  },
  {
    id: "plan-pack10",
    name: "10-Session Flex Pack",
    priceNaira: 42000,
    billingLabel: "valid for 60 days",
  },
  {
    id: "plan-monthly",
    name: "Unlimited Studio Pass",
    priceNaira: 75000,
    billingLabel: "per month",
  },
];

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  classes: FitnessClass[];
  selectedClassId: string;
  selectedPlanId?: string;
  member: MemberUser | null;
  bookings: BookingRecord[];
  onCreateBooking: (booking: Omit<BookingRecord, "id">) => void;
  onCancelBooking: (bookingId: string) => void;
}

export default function BookingModal({
  isOpen,
  onClose,
  classes,
  selectedClassId,
  selectedPlanId,
  member,
  bookings,
  onCreateBooking,
  onCancelBooking,
}: BookingModalProps) {
  const [chosenClassId, setChosenClassId] = useState(selectedClassId || classes[0]?.id || "");
  const [chosenPlanId, setChosenPlanId] = useState(
    selectedPlanId || MODAL_MEMBERSHIP_PLANS[0].id
  );
  const [memberName, setMemberName] = useState(member?.name || "");
  const [phone, setPhone] = useState(member?.phone || "");
  const [date, setDate] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");

  useEffect(() => {
    setDate((prev) => prev || new Date().toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (selectedClassId) setChosenClassId(selectedClassId);
  }, [selectedClassId]);

  useEffect(() => {
    if (selectedPlanId) setChosenPlanId(selectedPlanId);
  }, [selectedPlanId]);

  useEffect(() => {
    if (member) {
      setMemberName((prev) => prev || member.name);
      setPhone((prev) => prev || member.phone);
    }
  }, [member]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const targetClass = classes.find((c) => c.id === chosenClassId);
    const targetPlan =
      MODAL_MEMBERSHIP_PLANS.find((p) => p.id === chosenPlanId) || MODAL_MEMBERSHIP_PLANS[0];
    const bookingDate = date || new Date().toISOString().split("T")[0];

    if (!targetClass || !memberName.trim() || !phone.trim()) return;

    onCreateBooking({
      classId: targetClass.id,
      classTitle: targetClass.title,
      timeSlot: targetClass.timeSlot,
      planName: targetPlan.name,
      memberName: memberName.trim(),
      phone: phone.trim(),
      date: bookingDate,
    });

    setSubmittedMessage(
      `Reserved "${targetClass.title}" (${targetPlan.name}) for ${bookingDate} at ${targetClass.timeSlot}.`
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-white">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <h3 className="text-lg font-bold">Session Booking &amp; Pass</h3>
            {!member && (
              <p className="mt-0.5 text-xs text-zinc-400">
                Have a member profile?{" "}
                <Link href="/signin" onClick={onClose} className="text-lime-400 underline">
                  Sign in to auto-fill
                </Link>
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmittedMessage("");
              onClose();
            }}
            className="rounded-lg px-2.5 py-1 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-300">Select Class</label>
            <select
              value={chosenClassId}
              onChange={(e) => setChosenClassId(e.target.value)}
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
            >
              {classes.map((item) => (
                <option key={item.id} value={item.id} disabled={item.spotsLeft <= 0}>
                  {item.title} — {item.timeSlot} ({item.spotsLeft} spots left)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300">Select Pass / Plan</label>
            <select
              value={chosenPlanId}
              onChange={(e) => setChosenPlanId(e.target.value)}
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
            >
              {MODAL_MEMBERSHIP_PLANS.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {plan.name} — ₦{plan.priceNaira.toLocaleString()} ({plan.billingLabel})
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-zinc-300">Full Name</label>
              <input
                type="text"
                required
                value={memberName}
                onChange={(e) => setMemberName(e.target.value)}
                placeholder="e.g. Chidi Nwosu"
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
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
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300">Session Date</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
            />
          </div>

          {submittedMessage && (
            <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
              {submittedMessage}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-lime-400 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-lime-300"
          >
            Confirm Reservation
          </button>
        </form>

        <div className="mt-6 border-t border-zinc-800 pt-4">
          <h4 className="text-sm font-semibold text-zinc-200">
            Active Reservations ({bookings.length})
          </h4>
          {bookings.length === 0 ? (
            <p className="mt-2 text-xs text-zinc-500">No bookings yet.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {bookings.map((b) => (
                <li
                  key={b.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-xs"
                >
                  <div>
                    <p className="font-semibold text-white">{b.classTitle}</p>
                    <p className="text-zinc-400">
                      {b.memberName} • {b.date} at {b.timeSlot}
                    </p>
                    <p className="text-[11px] text-lime-400">{b.planName}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-400">
                      Confirmed
                    </span>
                    <button
                      type="button"
                      onClick={() => onCancelBooking(b.id)}
                      className="rounded border border-zinc-700 px-2 py-0.5 text-zinc-300 hover:border-red-500 hover:text-red-400"
                    >
                      Cancel
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}