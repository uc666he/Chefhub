"use client";
import React, { useState, useEffect } from 'react';
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../../config/Firebase"; 
import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { FiLoader, FiUploadCloud } from "react-icons/fi";

export default function UploadForm() {
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState(null);
    
    const [formData, setFormData] = useState({
        tip: "",
        cat: "Main Course",
        desc: ""
    });

    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        const payload = {
            ...formData,
            author: user?.displayName || "Anonymous Chef",
            authorImg: user?.photoURL || "https://ui-avatars.com/api/?name=Chef",
            refId: user?.uid || "anonymous",
            timestamp: serverTimestamp(),
        };

        try {
            await addDoc(collection(db, "recipes"), payload);
            router.push("/tips"); 
        } catch (error) {
            console.error("Error saving recipe:", error);
            alert("Failed to publish recipe.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen relative">
            {/* Background Image Layer using BE3.jpg */}
            <div 
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: "url('/BE3.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            />
            {/* Dark Overlay to maintain readability */}
            <div className="absolute inset-0 z-0 bg-slate-950/60" />

            {/* Form Content */}
            <section className="relative z-10 max-w-2xl mx-auto py-32 px-6">
                <div className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">Share Your Craft</h1>
                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Publish your culinary masterpiece</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-md p-10 rounded-[3rem] space-y-8">
                    <div>
                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Recipe Title</label>
                        <input 
                            name="tip" 
                            value={formData.tip} 
                            onChange={handleChange} 
                            required 
                            style={{ color: '#ffffff', backgroundColor: 'transparent' }}
                            className="w-full px-6 py-4 border border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium" 
                            placeholder="e.g. Jollof Rice Special" 
                        />
                    </div>

                    <div>
                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Category</label>
                        <select 
                            name="cat" 
                            value={formData.cat} 
                            onChange={handleChange} 
                            className="w-full px-6 py-4 bg-slate-900 border border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium text-white"
                        >
                            <option value="Main Course">Main Course</option>
                            <option value="Appetizer">Appetizer</option>
                            <option value="Dessert">Dessert</option>
                            <option value="Beverage">Beverage</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Instructions / Description</label>
                        <textarea 
                            name="desc" 
                            value={formData.desc} 
                            onChange={handleChange} 
                            required 
                            rows="6" 
                            style={{ color: '#ffffff', backgroundColor: 'transparent' }}
                            className="w-full px-6 py-4 border border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium" 
                            placeholder="Share your cooking process..." 
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-all disabled:opacity-50"
                    >
                        {loading ? <FiLoader className="animate-spin text-xl" /> : <><FiUploadCloud /> Publish Recipe</>}
                    </button>
                </form>
            </section>
        </main>
    );
}