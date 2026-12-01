"use client";
import React, { useEffect, useState } from 'react';
import { Theme } from "@/components/Theme";
import Link from "next/link";
import { FiTrash2 } from "react-icons/fi";
import { collection, getDocs, doc, deleteDoc, query, orderBy } from "firebase/firestore";
import { auth, db } from '../../config/Firebase';
import { onAuthStateChanged } from "firebase/auth";

const CulinaryStories = () => {
    const [tips, setTips] = useState([]);
    const [currentUserId, setCurrentUserId] = useState(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUserId(user ? user.uid : null);
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const fetchTips = async () => {
            try {
                const q = query(collection(db, "recipes"), orderBy("timestamp", "desc"));
                const snapshot = await getDocs(q);
                setTips(snapshot.docs.map(doc => ({ postId: doc.id, ...doc.data() })));
            } catch (error) { console.error("Error fetching recipes:", error); }
        };
        fetchTips();
    }, []);

    const handleDelete = async (id) => {
        if (confirm("Delete this story?")) {
            try {
                await deleteDoc(doc(db, "recipes", id));
                setTips(prev => prev.filter(t => t.postId !== id));
            } catch (error) {
                console.error("Error deleting:", error);
            }
        }
    };

    return (
        <main className="min-h-screen relative bg-slate-950">
            {/* Background Image Layer */}
            <div 
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: "url('/BE2.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            />
            {/* Brightened Overlay */}
            <div className="absolute inset-0 z-0 bg-slate-950/40" />

            <section className="relative z-10 pt-32 pb-20 px-6 text-center">
                {/* Border removed here */}
                <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-md p-12 rounded-[3rem]">
                    <h1 className="flex flex-wrap justify-center gap-x-4 text-4xl md:text-7xl font-black mb-6 tracking-tighter text-white">
                        <span>Culinary</span> 
                        <span style={{ color: Theme.primaryOrange || '#f97316' }}>Stories.</span>
                    </h1>
                    <p className="text-lg text-slate-400 mb-10 leading-relaxed">
                        Explore professional techniques, family secrets, and traditional dishes shared by the finest chefs.
                    </p>
                    <Link href="/upload" className="inline-block bg-emerald-600 text-white px-10 py-5 rounded-2xl font-black hover:scale-105 transition-transform">
                        Share Your Story
                    </Link>
                </div>
            </section>

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
                {tips.length === 0 ? (
                    <div className="text-center py-20 bg-white/5 backdrop-blur-md rounded-[2.5rem]">
                        <p className="text-slate-400 font-bold">The kitchen is quiet...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {tips.map((tip) => (
                            /* Borders removed from article cards */
                            <article key={tip.postId} className="group bg-white/5 backdrop-blur-md rounded-[2.5rem] p-8 transition-all hover:-translate-y-2 relative">
                                {currentUserId === tip.refId && (
                                    <button onClick={() => handleDelete(tip.postId)} className="absolute top-8 right-8 text-slate-400 hover:text-red-500 transition-colors">
                                        <FiTrash2 size={20} />
                                    </button>
                                )}
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1 rounded-full text-white mb-6 inline-block" style={{ backgroundColor: Theme.primaryOrange || '#f97316' }}>
                                    {tip.cat || "Recipe"}
                                </span>
                                <h2 className="text-2xl font-black mb-4 tracking-tight text-white">{tip.tip || tip.title}</h2>
                                <p className="text-slate-400 text-sm mb-8 line-clamp-3 leading-relaxed">{tip.desc}</p>
                                <Link href={`/recipes/${tip.postId}`} className="font-black text-sm text-white underline decoration-emerald-500 underline-offset-4">
                                    Read Steps
                                </Link>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
};

export default CulinaryStories;