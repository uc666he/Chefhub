import React from 'react';
import ProfileClient from '@/components/ProfileClient';
export const metadata = {
  title: 'Chef Profile | ChefHub Africa',
};

export default function ProfilePage() {
  return (
    <main className="min-h-screen">
      <ProfileClient />
    </main>
  );
}