import React from 'react';
import ProfileClient from '../../components/ProfileClient'; // Ensure this matches your file name

export const metadata = {
  title: 'Chef Profile | ChefHub Africa',
  description: 'Manage your creator profile and culinary credentials on ChefHub Africa.',
};

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      <ProfileClient />
    </main>
  );
}