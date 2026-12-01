"use client";
import React, { useState, useEffect } from 'react';
import { auth } from "@/config/Firebase"; 
import { onAuthStateChanged } from "firebase/auth";
import { FiUser, FiMail, FiLogOut } from "react-icons/fi";
import { signOut } from "firebase/auth";

export default function ProfileClient() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="max-w-2xl mx-auto py-20 px-6">
            <h1 className="text-4xl font-black mb-10 tracking-tighter">Chef Profile</h1>
            
            {user ? (
                <div className="glass-card rounded-[2.5rem] p-10 flex flex-col items-center text-center">
                    <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center mb-6">
                        <FiUser className="text-4xl text-emerald-600" />
                    </div>
                    
                    <h2 className="text-2xl font-black mb-1">Welcome back, Chef</h2>
                    <p className="text-slate-400 text-sm mb-8">{user.email}</p>

                    <button 
                        onClick={() => signOut(auth)}
                        className="flex items-center gap-2 bg-slate-900 dark:bg-slate-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-600 transition-colors"
                    >
                        <FiLogOut /> Sign Out
                    </button>
                </div>
            ) : (
                <div className="glass-card rounded-[2.5rem] p-12 text-center">
                    <p className="font-bold text-slate-500">Please sign in to access your culinary dashboard.</p>
                </div>
            )}
        </div>
    );
}