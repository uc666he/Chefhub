"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

// Helper component for individual review cards
const ReviewCard = ({ review }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const commentLimit = 60; // Character limit before "Read More" appears

  const shouldShowReadMore = review.comment.length > commentLimit;
  const displayComment = isExpanded ? review.comment : review.comment.slice(0, commentLimit) + "...";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-md"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-white font-bold text-lg">{review.name}</h3>
        <span className="text-emerald-500 text-xs font-black uppercase bg-emerald-500/10 px-2 py-1 rounded">
          {review.dish}
        </span>
      </div>
      <p className="text-slate-300 italic text-sm leading-relaxed mb-4">
        "{displayComment}"
      </p>
      {shouldShowReadMore && (
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-emerald-500 text-xs font-bold hover:text-emerald-400 transition-colors"
        >
          {isExpanded ? "Read Less" : "Read More"}
        </button>
      )}
    </motion.div>
  );
};

export default function Home() {
  const reviews = [
    { name: "Precious", dish: "Indomie with Fish", comment: "The spice level was perfect, and the fish was incredibly fresh! I loved how easy it was to track the progress of this recipe." },
    { name: "Mary", dish: "Edikang Ikong", comment: "Authentic taste that reminds me exactly of home. Simply delicious. I will definitely be sharing this with my family." },
    { name: "Testimony", dish: "Okro Soup", comment: "The texture was spot on. My favorite dish on the entire platform. Every African creator needs to try this." },
    { name: "Francisca", dish: "Jollof Rice", comment: "The smokiness is unmatched. I finally learned how to master this craft thanks to the clear steps provided on this dashboard." },
  ];

  return (
    <div className="min-h-screen flex flex-col relative bg-slate-950 overflow-hidden">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/BE1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div className="absolute inset-0 z-0 bg-slate-950/70" />

      {/* Hero Section */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-2xl w-full">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-tight drop-shadow-lg">
            Master the Craft<span className="text-emerald-500">.</span>
          </h1>
          <p className="text-slate-100 text-lg md:text-xl mb-10 leading-relaxed max-w-lg mx-auto drop-shadow-md">
            The definitive culinary dashboard for African creators. 
            Upload recipes, track your progress, and master your heritage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login" className="px-10 py-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-black transition-all shadow-xl">
              Get Started
            </Link>
            <Link href="/recipes" className="px-10 py-5 bg-white/20 hover:bg-white/30 text-white rounded-2xl font-bold transition-all backdrop-blur-sm">
              Browse Recipes
            </Link>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="w-full max-w-5xl mt-20 pb-20 px-6">
          <h2 className="text-3xl font-black text-white mb-10 text-center">Community Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review, i) => (
              <ReviewCard key={i} review={review} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}