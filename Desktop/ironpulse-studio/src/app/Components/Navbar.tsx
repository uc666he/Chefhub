"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface MemberUser {
  name: string;
  phone: string;
  goal: string;
}

interface NavbarProps {
  bookingCount?: number;
  member?: MemberUser | null;
  onOpenBooking?: () => void;
  onSignOut?: () => void;
}

export default function Navbar({
  bookingCount = 0,
  member = null,
  onOpenBooking,
  onSignOut,
}: NavbarProps) {
  const pathname = usePathname();

  const navLinkClass = (href: string) =>
    pathname === href
      ? "font-semibold text-lime-400"
      : "text-zinc-300 transition hover:text-white";

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5">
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

        <nav className="hidden gap-6 text-sm md:flex">
          <Link href="/" className={navLinkClass("/")}>
            Classes
          </Link>
          <Link href="/memberships" className={navLinkClass("/memberships")}>
            Memberships
          </Link>
          <Link href="/training" className={navLinkClass("/training")}>
            Training
          </Link>
          <Link href="/studio" className={navLinkClass("/studio")}>
            Abuja Studio
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          {member ? (
            <div className="flex items-center gap-2">
              <Link
                href="/signin"
                className="hidden rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-200 hover:border-zinc-500 sm:inline-block"
              >
                {member.name}
              </Link>
              {onSignOut && (
                <button
                  type="button"
                  onClick={onSignOut}
                  className="rounded-lg border border-zinc-800 px-2.5 py-2 text-xs text-zinc-400 hover:border-red-500/50 hover:text-red-400"
                >
                  Sign Out
                </button>
              )}
            </div>
          ) : (
            <Link
              href="/signin"
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-lime-400 hover:text-lime-400 sm:text-sm"
            >
              Sign In
            </Link>
          )}

          {onOpenBooking ? (
            <button
              type="button"
              onClick={onOpenBooking}
              className="rounded-lg bg-lime-400 px-3.5 py-2 text-xs font-bold text-zinc-950 transition hover:bg-lime-300 sm:px-4 sm:text-sm"
            >
              Book ({bookingCount})
            </button>
          ) : (
            <Link
              href="/"
              className="rounded-lg bg-lime-400 px-3.5 py-2 text-xs font-bold text-zinc-950 transition hover:bg-lime-300 sm:px-4 sm:text-sm"
            >
              Book Class
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Nav Strip */}
      <nav className="flex justify-around border-t border-zinc-800/80 px-2 py-2 text-xs md:hidden">
        <Link href="/" className={navLinkClass("/")}>
          Classes
        </Link>
        <Link href="/memberships" className={navLinkClass("/memberships")}>
          Memberships
        </Link>
        <Link href="/training" className={navLinkClass("/training")}>
          Training
        </Link>
        <Link href="/studio" className={navLinkClass("/studio")}>
          Abuja Studio
        </Link>
      </nav>
    </header>
  );
}