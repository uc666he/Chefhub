import React from 'react';
import MedicalResources from "./tips";

export const metadata = {
  title: 'Recipe Board | ChefHub Africa',
  description: 'Explore and contribute reliable culinary records on ChefHub Africa.',
};

export default function TipsPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      <MedicalResources />
    </main>
  );
}