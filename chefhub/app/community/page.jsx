"use client";
import React, { useState } from 'react';

const reviewsData = [
  { 
    id: 1, 
    ingredient: "Jollof Rice Spice Blend", 
    user: "Chef Ade", 
    review: "This blend is absolutely essential for the perfect smoky flavor. I've used it in three different restaurants and the consistency is unmatched. It really brings out the depth of the scotch bonnet peppers without being overpowering." 
  },
  { 
    id: 2, 
    ingredient: "Ayamase Sauce Base", 
    user: "Sarah K.", 
    review: "Changed my cooking game. The green pepper balance is perfect. I highly recommend pairing this with local palm oil for the most authentic flavor profile." 
  },
  { 
    id: 3, 
    ingredient: "Suya Spice Rub", 
    user: "Tunde O.", 
    review: "Finally, a rub that captures the authentic street-food aroma. I used this on some grilled skewers last weekend and the guests couldn't stop asking for the recipe. It has just the right amount of heat and peanut earthiness." 
  },
  { 
    id: 4, 
    ingredient: "Smoked Paprika Infusion", 
    user: "Elena M.", 
    review: "I was skeptical about using this for traditional dishes, but it adds a beautiful depth to my bean stews. A little goes a long way, so one jar lasts quite a while. Definitely a pantry staple from now on." 
  }
];

export default function CommunityPage() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleReview = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <main className="min-h-screen relative">
      {/* Background Layer */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/BE5.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* Dark Overlay to ensure text readability */}
      <div className="absolute inset-0 z-0 bg-slate-950/80" />

      {/* Content Layer */}
      <div className="relative z-10 pt-32 px-6 max-w-4xl mx-auto text-white">
        <h1 className="text-5xl font-black mb-12 tracking-tighter">Ingredient Reviews</h1>
        
        <div className="space-y-6">
          {reviewsData.map((item) => (
            <div key={item.id} className="bg-white/5 backdrop-blur-md p-8 rounded-[2rem] border border-white/10">
              <h2 className="text-xl font-black text-emerald-500 mb-2">{item.ingredient}</h2>
              <p className="text-sm text-slate-400 mb-4 italic">Reviewed by {item.user}</p>
              
              <p className={`text-slate-200 leading-relaxed ${expandedId === item.id ? "" : "line-clamp-2"}`}>
                {item.review}
              </p>
              
              <button 
                onClick={() => toggleReview(item.id)}
                className="mt-4 text-emerald-500 font-black text-sm underline underline-offset-4"
              >
                {expandedId === item.id ? "Show Less" : "Read More"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}