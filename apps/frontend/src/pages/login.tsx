import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../providers/AuthProvider';

export default function UserLoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') ?? '').trim();
    const password = String(data.get('password') ?? '').trim();

    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await login({ email, password });
      await router.push('/user-dashboard');
    } catch {
      setError('Login failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16 lg:py-20">
      <section className="animate-fade-in grid overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(28,25,23,0.65)] lg:grid-cols-[1.05fr_0.95fr]">
        <aside className="border-b border-stone-200/70 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700 p-8 text-stone-100 lg:border-b-0 lg:border-r">
          <p className="text-xs uppercase tracking-[0.2em] text-stone-300">Member Portal</p>
          <h1 className="font-display mt-3 text-5xl">Welcome Back</h1>
          <p className="mt-4 text-sm leading-7 text-stone-300">
            Sign in to manage your profile, track bookmarked projects, and access your personalized dashboard.
          </p>
          <div className="mt-8 space-y-3 text-sm text-stone-200">
            <p className="rounded-2xl border border-stone-600/70 bg-stone-800/35 px-4 py-3">✓ Saved project collections</p>
            <p className="rounded-2xl border border-stone-600/70 bg-stone-800/35 px-4 py-3">✓ Content updates and announcements</p>
            <p className="rounded-2xl border border-stone-600/70 bg-stone-800/35 px-4 py-3">✓ Access to user-only dashboard modules</p>
          </div>
        </aside>

        <div className="bg-white p-8 sm:p-10">
          <h2 className="text-2xl font-semibold text-stone-900">User Login</h2>
          <p className="mt-2 text-sm text-stone-600">Use your email and password to continue.</p>
          <form className="mt-8 space-y-5" onSubmit={submit}>
            <label className="block">
              <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-stone-500">Email</span>
              <input className="input-field w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none" name="email" type="email" required />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-stone-500">Password</span>
              <input className="input-field w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none" name="password" type="password" required />
            </label>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              className="btn-primary rounded-full bg-stone-900 px-7 py-3 text-sm text-stone-50 transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
              type="submit"
              disabled={submitting}
            >
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
            <p className="text-sm text-stone-600">
              Don&apos;t have an account?{' '}
              <Link className="text-stone-900 underline underline-offset-2 transition-colors hover:text-brand-600" href="/signup">
                Sign Up
              </Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
