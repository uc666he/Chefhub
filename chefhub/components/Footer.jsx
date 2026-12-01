"use client";
import React from 'react';
import Link from "next/link";
import { FaFacebook, FaLinkedin, FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full bg-white/50 dark:bg-slate-950/50 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
                    
                    {/* Branding */}
                    <div className="md:col-span-2">
                        <Link href="/" className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white mb-4 block">
                            ChefHub<span className="text-emerald-600">.</span>
                        </Link>
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-sm">
                            Preserving the heritage of African cuisine through a digital cookbook for the next generation of chefs.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="font-black text-xs uppercase tracking-widest text-slate-900 dark:text-white mb-6">Platform</h4>
                        <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
                            <li><Link href="/tips" className="hover:text-emerald-600 transition-colors">Explore</Link></li>
                            <li><Link href="/upload" className="hover:text-emerald-600 transition-colors">Share</Link></li>
                            <li><Link href="/profile" className="hover:text-emerald-600 transition-colors">Cookbook</Link></li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div>
                        <h4 className="font-black text-xs uppercase tracking-widest text-slate-900 dark:text-white mb-6">Connect</h4>
                        <div className="flex gap-4">
                            {[FaFacebook, FaInstagram, BsTwitterX, FaLinkedin].map((Icon, idx) => (
                                <a key={idx} href="#" className="p-3 bg-slate-100 dark:bg-slate-900 rounded-full hover:bg-emerald-600 hover:text-white transition-all">
                                    <Icon className="text-sm" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-20 pt-10 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    <p>© {currentYear} ChefHub Africa. All rights reserved.</p>
                    <p>Designed for the culinary journey.</p>
                </div>
            </div>
        </footer>
    );
}