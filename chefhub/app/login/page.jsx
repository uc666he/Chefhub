"use client";
import React, { useState } from 'react';
import { auth, googleProvider } from "@/config/Firebase";
import { signInWithPopup, signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Theme } from "@/components/Theme";
import { FiMail, FiLock, FiArrowRight, FiLoader } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      router.push("/");
    } catch (error) {
      console.error("Google Auth Error:", error);
      alert("Could not sign in with Google.");
    }
  };

  const handleEmailSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/");
    } catch (error) {
      console.error("Auth Error:", error);
      alert("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative flex items-center justify-center p-6">
      {/* Background Layer */}
      <div 
        className="absolute inset-0 z-0"
        style={{
            backgroundImage: "url('/BE4.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
        }}
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 z-0 bg-slate-950/70" />

      {/* Form Content - Added my-10 to create vertical breathing room from navbar */}
      <div className="relative z-10 glass-card p-10 md:p-16 rounded-[3rem] max-w-md w-full bg-white/10 backdrop-blur-md border border-white/5 my-10">
        <h2 className="text-4xl font-black mb-8 text-center text-white tracking-tighter">
          Welcome Back
        </h2>

        {/* Google Button */}
        <button 
          onClick={handleGoogleSignIn}
          className="w-full py-4 mb-6 bg-white text-slate-900 font-bold rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform"
        >
          <FcGoogle size={20} /> Continue with Google
        </button>

        <div className="flex items-center gap-4 mb-6 text-slate-300 text-xs font-bold uppercase">
          <div className="h-px bg-white/20 flex-1" /> OR <div className="h-px bg-white/20 flex-1" />
        </div>

        <form onSubmit={handleEmailSignIn} className="space-y-6">
          <div className="relative">
            <FiMail className="absolute left-4 top-5 text-slate-400" />
            <input 
              type="email" required placeholder="chef@example.com"
              className="w-full p-4 pl-12 bg-white/10 rounded-2xl border border-white/20 outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium text-white placeholder:text-slate-400"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative">
            <FiLock className="absolute left-4 top-5 text-slate-400" />
            <input 
              type="password" required placeholder="••••••••"
              className="w-full p-4 pl-12 bg-white/10 rounded-2xl border border-white/20 outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium text-white placeholder:text-slate-400"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full py-5 rounded-2xl text-white font-black text-sm shadow-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform disabled:opacity-70" 
            style={{ backgroundColor: Theme.primaryOrange || '#f97316' }}
          >
            {loading ? <FiLoader className="animate-spin text-lg" /> : <><>Continue with Email</> <FiArrowRight /></>}
          </button>
        </form>
      </div>
    </main>
  );
}