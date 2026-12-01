"use client";
import { useState } from "react";
import { Theme } from "@/components/Theme";
import { FiMail, FiLock, FiArrowRight, FiLoader } from "react-icons/fi";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    console.log("Authenticating:", { email, password });
    setTimeout(() => {
      setLoading(false);
      alert(`Welcome back, Chef!`);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      {/* Refined using the glass-card utility for consistent design */}
      <div className="glass-card p-10 md:p-16 rounded-[3rem] max-w-md w-full">
        <h2 className="text-4xl font-black mb-2 text-center text-slate-900 dark:text-white tracking-tighter">
          Welcome Back
        </h2>
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center mb-10">
          Enter your credentials to access your culinary dashboard.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
              Email Address
            </label>
            <div className="relative">
                <FiMail className="absolute left-4 top-5 text-slate-400" />
                <input 
                  type="email" 
                  required 
                  placeholder="chef@example.com"
                  className="w-full p-4 pl-12 bg-white/50 dark:bg-slate-950/50 rounded-2xl border border-white/20 outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium"
                  onChange={(e) => setEmail(e.target.value)}
                />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
              Password
            </label>
            <div className="relative">
                <FiLock className="absolute left-4 top-5 text-slate-400" />
                <input 
                  type="password" 
                  required 
                  placeholder="••••••••"
                  className="w-full p-4 pl-12 bg-white/50 dark:bg-slate-950/50 rounded-2xl border border-white/20 outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium"
                  onChange={(e) => setPassword(e.target.value)}
                />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-5 rounded-2xl text-white font-black text-sm shadow-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform disabled:opacity-70" 
            style={{ backgroundColor: Theme.primaryOrange || '#f97316' }}
          >
            {loading ? (
                <FiLoader className="animate-spin text-lg" />
            ) : (
                <>Enter Kitchen <FiArrowRight /></>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}