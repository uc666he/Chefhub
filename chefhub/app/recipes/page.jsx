import React from 'react';

const recipes = [
  { name: "Jollof Rice", ingredients: ["Rice", "Tomato paste", "Scotch bonnet", "Onions", "Thyme", "Curry powder"] },
  { name: "Fried Rice", ingredients: ["Rice", "Liver", "Carrots", "Green beans", "Sweet corn", "Curry powder"] },
  { name: "Egusi Soup", ingredients: ["Ground Egusi", "Palm oil", "Spinach", "Stockfish", "Locust beans"] },
  { name: "Amala & Ewedu", ingredients: ["Yam flour", "Ewedu leaves", "Potash", "Locust beans", "Crayfish"] }
];

export default function RecipesPage() {
  return (
    <main className="min-h-screen relative pt-32 px-6 pb-20">
      {/* Background Image Layer using BE7.jpg */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/BE7.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div className="absolute inset-0 z-0 bg-slate-950/80" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <h1 className="text-5xl font-black text-white mb-12 tracking-tighter">
          Browse <span className="text-emerald-500">Recipes</span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {recipes.map((dish, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 hover:border-emerald-500 transition-all">
              <h3 className="text-2xl font-black text-white mb-4">{dish.name}</h3>
              <ul className="grid grid-cols-2 gap-3">
                {dish.ingredients.map((ing, i) => (
                  <li key={i} className="text-sm text-slate-200 flex items-center">
                    <span className="mr-2 text-emerald-500">•</span> {ing}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}