"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { RiMenu3Fill } from "react-icons/ri";
import { IoMdClose } from "react-icons/io";
import { auth } from "@/config/Firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!auth) return;
    try {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });
      return () => unsubscribe();
    } catch {
      return undefined;
    }
  }, []);

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
    } catch {
      // Ignore sign-out errors during cleanup
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/80 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1">
          <span className="text-2xl font-black text-white">
            ChefHub<span className="text-emerald-500">.</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-sm font-bold text-slate-300 hover:text-emerald-500 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/tips"
            className="text-sm font-bold text-slate-300 hover:text-emerald-500 transition-colors"
          >
            Stories
          </Link>
          <Link
            href="/upload"
            className="text-sm font-bold text-slate-300 hover:text-emerald-500 transition-colors"
          >
            Share Dish
          </Link>
          <Link
            href="/community"
            className="text-sm font-bold text-slate-300 hover:text-emerald-500 transition-colors"
          >
            Community
          </Link>
        </div>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center">
          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="text-sm font-bold text-red-400 hover:text-red-300"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="bg-emerald-600 text-white px-6 py-2.5 rounded-full text-sm font-black hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-900/20"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-2xl text-white"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <IoMdClose /> : <RiMenu3Fill />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute w-full bg-slate-950 border-b border-white/10 p-6 flex flex-col gap-6 animate-in slide-in-from-top-4">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-black"
          >
            Home
          </Link>
          <Link
            href="/tips"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-black"
          >
            Stories
          </Link>
          <Link
            href="/upload"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-black"
          >
            Share Dish
          </Link>
          <Link
            href="/community"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-black"
          >
            Community
          </Link>
        </div>
      )}
    </nav>
  );
}