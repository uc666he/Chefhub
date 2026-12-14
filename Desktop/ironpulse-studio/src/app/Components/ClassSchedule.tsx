"use client";

import { useState } from "react";
import { FitnessClass } from "@/app/data/classes";

interface ClassScheduleProps {
  classes: FitnessClass[];
  onBookClass: (fitnessClass: FitnessClass) => void;
}

const CATEGORIES = ["All", "Strength", "Cardio", "Mobility"] as const;

export default function ClassSchedule({ classes, onBookClass }: ClassScheduleProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filteredClasses =
    selectedCategory === "All"
      ? classes
      : classes.filter((item) => item.category === selectedCategory);

  return (
    <section id="classes" className="bg-zinc-900 py-16 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Session Schedule</h2>
            <p className="mt-1 text-sm text-zinc-400">
              Filter by focus area and lock in your spot before the session fills up.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-lime-400 text-zinc-950"
                      : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredClasses.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
            >
              <div>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-48 w-full object-cover"
                />

                <div className="p-6 pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-zinc-800 px-2.5 py-1 text-xs font-semibold text-lime-400">
                      {item.category}
                    </span>
                    <span className="text-xs text-zinc-400">{item.timeSlot}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{item.description}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-zinc-800/80 px-6 py-4">
                <div>
                  <p className="text-sm font-semibold text-white">
                    ₦{item.priceNaira.toLocaleString()}
                  </p>
                  <p className="text-xs text-zinc-400">
                    Coach {item.coach} • {item.spotsLeft} spots left
                  </p>
                </div>

                <button
                  type="button"
                  disabled={item.spotsLeft <= 0}
                  onClick={() => onBookClass(item)}
                  className="rounded-lg bg-lime-400 px-4 py-2 text-sm font-bold text-zinc-950 transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
                >
                  {item.spotsLeft > 0 ? "Book Now" : "Full"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}