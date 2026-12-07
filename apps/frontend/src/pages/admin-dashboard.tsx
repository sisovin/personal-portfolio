import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../providers/AuthProvider';

export default function AdminDashboardPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      void router.replace('/admin-login');
      return;
    }

    if (!loading && user && user.role !== 'admin') {
      logout();
      void router.replace('/admin-login');
    }
  }, [loading, logout, router, user]);

  if (loading || !user) {
    return <main className="mx-auto w-full max-w-5xl px-6 py-16 text-sm text-stone-500">Loading dashboard…</main>;
  }

  const modules = [
    { href: '/dashboard/admin/projects', title: 'Manage Projects', description: 'Create and curate your project showcase.' },
    { href: '/dashboard/admin/blog', title: 'Manage Blog Posts', description: 'Draft, publish, and revise articles.' },
    { href: '/dashboard/admin/skills', title: 'Manage Skills', description: 'Maintain skills and proficiency levels.' },
    { href: '/dashboard/admin/experiences', title: 'Manage Experiences', description: 'Edit timeline and career highlights.' },
    { href: '/dashboard/admin/messages', title: 'Manage Messages', description: 'Review and respond to contact submissions.' },
    { href: '/dashboard/admin/profile', title: 'Admin Profile', description: 'Update profile and account preferences.' },
  ];

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-16 lg:py-20">
      <div className="animate-fade-in grid gap-8 lg:grid-cols-[270px_1fr]">
        <aside className="h-fit rounded-3xl border border-stone-200/80 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700 p-6 text-stone-100 shadow-[0_16px_40px_-24px_rgba(28,25,23,0.8)]">
          <p className="text-xs uppercase tracking-[0.18em] text-stone-300">Admin Workspace</p>
          <h1 className="font-display mt-3 text-4xl">Dashboard</h1>
          <p className="mt-3 text-sm text-stone-300">{user.email}</p>
          <div className="mt-6 space-y-2">
            <div className="rounded-2xl bg-white/10 px-4 py-2.5 text-sm text-white">Overview</div>
            <div className="rounded-2xl border border-white/25 px-4 py-2.5 text-sm text-stone-100">Content tools</div>
            <div className="rounded-2xl border border-white/25 px-4 py-2.5 text-sm text-stone-100">Analytics</div>
            <div className="rounded-2xl border border-white/25 px-4 py-2.5 text-sm text-stone-100">Settings</div>
          </div>
          <button
            className="btn-primary mt-6 w-full rounded-2xl bg-white px-4 py-2.5 text-sm font-medium text-stone-900 transition hover:bg-stone-100"
            onClick={() => {
              logout();
              void router.push('/admin-login');
            }}
            type="button"
          >
            Logout
          </button>
        </aside>

        <section className="space-y-6">
          <article className="rounded-3xl border border-stone-200/80 bg-white/95 p-7 shadow-[0_14px_38px_-28px_rgba(28,25,23,0.55)]">
            <p className="text-xs uppercase tracking-[0.16em] text-stone-500">Admin Dashboard</p>
            <h2 className="font-display mt-2 text-4xl text-stone-900">Content Management</h2>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              Manage portfolio data, publishing workflows, and inbound messages from one centralized workspace.
            </p>
          </article>

          <div className="grid gap-4 md:grid-cols-2">
            {modules.map((module) => (
              <Link
                key={module.href}
                className="card-hover rounded-2xl border border-stone-200/80 bg-white p-5 text-stone-700 no-underline shadow-[0_12px_30px_-24px_rgba(28,25,23,0.5)] transition hover:border-stone-900 hover:text-stone-900"
                href={module.href}
              >
                <h3 className="text-base font-semibold">{module.title}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">{module.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
