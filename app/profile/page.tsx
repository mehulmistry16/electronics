'use client';

import RouteGuard from '@/components/RouteGuard';
import ProfileForm from '@/components/ProfileForm';

export default function ProfilePage() {
  return (
    <RouteGuard require="auth">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h1>
        <ProfileForm />
      </div>
    </RouteGuard>
  );
}
