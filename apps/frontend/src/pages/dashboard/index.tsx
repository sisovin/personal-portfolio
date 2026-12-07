import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useUserProfile } from '../../hooks/useUserProfile';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../providers/AuthProvider';

const Dashboard = () => {
  const router = useRouter();
  const { user, loading } = useUserProfile();
  const { logout } = useAuth();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      void router.replace('/dashboard/login');
    }
  }, [loading, router, user]);

  if (loading || !user) return <p>Loading...</p>;

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <header className="p-4 bg-gray-800 text-white flex justify-between items-center">
        <h1>Dashboard</h1>
        <Button onClick={toggleDarkMode}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </Button>
      </header>
      <main className="p-4">
        <h2>Dashboard overview</h2>
        {user && <p>Email: {user.email}</p>}
        <Button onClick={() => router.push('/dashboard/admin/projects')}>
          Manage Projects
        </Button>
        <Button onClick={() => router.push('/dashboard/admin/blog')}>
          Manage Blog Posts
        </Button>
        <Button onClick={() => router.push('/dashboard/admin/profile')}>
          User Profile Settings
        </Button>
        <Button onClick={() => router.push('/dashboard/admin/skills')}>
          Manage Skills
        </Button>
        <Button onClick={() => router.push('/dashboard/admin/experiences')}>
          Manage Experience
        </Button>
        <Button onClick={() => router.push('/dashboard/admin/messages')}>
          Contact Inbox
        </Button>
        <Button variant="secondary" onClick={logout}>
          Logout
        </Button>
      </main>
    </div>
  );
};

export default Dashboard;
