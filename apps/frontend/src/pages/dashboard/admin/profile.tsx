import { useUserProfile } from '../../../hooks/useUserProfile';

export default function Profile() {
  const { user, loading } = useUserProfile();

  return (
    <main className="p-4">
      <h1>User Profile Settings</h1>
      {loading ? <p>Loading…</p> : user ? <p>Email: {user.email}</p> : <p>Sign in to view your profile.</p>}
    </main>
  );
}
