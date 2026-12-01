import React from 'react';
import UploadClient from "./upload";

export const metadata = {
  title: 'Share a Recipe | ChefHub Africa',
  description: 'Upload your culinary creations and traditional African recipes to ChefHub.',
};

export default function UploadPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      <UploadClient />
    </main>
  );
}