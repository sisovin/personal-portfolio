import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../providers/AuthProvider';

export default function UserDashboardPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      void router.replace('/login');
    }
  }, [loading, router, user]);

  if (loading || !user) {
    return <main className="mx-auto w-full max-w-5xl px-6 py-16 text-sm text-stone-500">Loading dashboard…</main>;
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-16 lg:py-20">
      <div className="animate-fade-in grid gap-8 lg:grid-cols-[270px_1fr]">
        <aside className="h-fit rounded-3xl border border-stone-200/80 bg-white/95 p-6 shadow-[0_12px_35px_-24px_rgba(28,25,23,0.65)]">
          <p className="text-xs uppercase tracking-[0.18em] text-stone-500">User Panel</p>
          <h1 className="font-display mt-3 text-4xl text-stone-900">Dashboard</h1>
          <p className="mt-3 text-sm text-stone-600">{user.email}</p>
          <div className="mt-6 space-y-2">
            <Link className="block rounded-2xl bg-stone-900 px-4 py-2.5 text-sm text-white no-underline" href="/user-dashboard">
              Overview
            </Link>
            <Link className="block rounded-2xl border border-stone-300 px-4 py-2.5 text-sm text-stone-700 no-underline transition hover:border-stone-900 hover:text-stone-900" href="/projects">
              Projects
            </Link>
            <Link className="block rounded-2xl border border-stone-300 px-4 py-2.5 text-sm text-stone-700 no-underline transition hover:border-stone-900 hover:text-stone-900" href="/blog">
              Blog posts
            </Link>
            <Link className="block rounded-2xl border border-stone-300 px-4 py-2.5 text-sm text-stone-700 no-underline transition hover:border-stone-900 hover:text-stone-900" href="/contact">
              Contact support
            </Link>
          </div>
          <button
            className="btn-primary mt-6 w-full rounded-2xl bg-stone-900 px-4 py-2.5 text-sm text-stone-50 transition hover:bg-brand-600"
            onClick={() => {
              logout();
              void router.push('/login');
            }}
            type="button"
          >
            Logout
          </button>
        </aside>

        <section className="space-y-6">
          <article className="rounded-3xl border border-stone-200/80 bg-white/95 p-7 shadow-[0_14px_38px_-28px_rgba(28,25,23,0.55)]">
            <p className="text-xs uppercase tracking-[0.16em] text-stone-500">Welcome back</p>
            <h2 className="font-display mt-2 text-4xl text-stone-900">Your portfolio space</h2>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              Keep track of recently published projects and blog posts, then jump back into exploration from your personal dashboard.
            </p>
          </article>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              { label: 'Saved projects', value: '12' },
              { label: 'Read posts', value: '28' },
              { label: 'Messages sent', value: '4' },
            ].map((item) => (
              <article key={item.label} className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-[0_12px_30px_-24px_rgba(28,25,23,0.5)]">
                <p className="text-xs uppercase tracking-[0.16em] text-stone-500">{item.label}</p>
                <p className="mt-3 font-display text-4xl text-stone-900">{item.value}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
