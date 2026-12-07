import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useUserProfile } from '../../../hooks/useUserProfile';

export default function Profile() {
  const router = useRouter();
  const { user, loading } = useUserProfile();

  useEffect(() => {
    if (!loading && !user) {
      void router.replace('/dashboard/login');
    }
  }, [loading, router, user]);

  if (loading || !user) return <p>Loading…</p>;

  return (
    <main className="p-4">
      <h1>User Profile Settings</h1>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      <p>Member since: {new Date(user.createdAt).toLocaleDateString()}</p>
    </main>
  );
}
