import { AppProps } from 'next/app';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { ThemeProvider } from '../providers/ThemeProvider';
import { AuthProvider } from '../providers/AuthProvider';
import { useAuth } from '../providers/AuthProvider';
import '../styles/globals.css';

function AppLayout({ Component, pageProps }: AppProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/blog', label: 'Blog' },
    { href: '/skills', label: 'Skills' },
    { href: '/experiences', label: 'Experiences' },
    { href: '/contact', label: 'Contact' },
  ];

  const dashboardPath = user?.role === 'admin' ? '/admin-dashboard' : '/user-dashboard';

  const isActive = (href: string) => {
    if (href === '/') return router.pathname === '/';
    return router.pathname === href || router.pathname.startsWith(`${href}/`);
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="sticky top-0 z-40 border-b border-stone-200/60 bg-stone-50/80 backdrop-blur-xl">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="flex h-16 items-center justify-between lg:h-20">
            <Link className="no-underline" href="/" onClick={closeMobileMenu}>
              <span className="group flex items-center gap-2 text-stone-900">
                <span className="font-display flex h-9 w-9 items-center justify-center rounded-lg bg-stone-900 text-xl text-stone-50 transition-colors group-hover:bg-brand-600">
                  A
                </span>
                <span className="font-display hidden text-xl tracking-tight sm:block">
                  Alex<span className="text-brand-600">.</span>
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  className={`nav-link text-sm ${isActive(item.href) ? 'active text-stone-900' : 'text-stone-600 hover:text-stone-900'}`}
                  href={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {user ? (
                <Link
                  className="hidden items-center gap-2 rounded-full bg-stone-100 px-3 py-1.5 text-sm text-stone-700 no-underline transition-colors hover:bg-stone-200 md:flex"
                  href={dashboardPath}
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-stone-900 text-xs font-medium text-stone-50">
                    {user.email.charAt(0).toUpperCase()}
                  </span>
                  <span>{user.role === 'admin' ? 'Admin' : 'Dashboard'}</span>
                </Link>
              ) : (
                <>
                  <Link className="hidden px-3 py-1.5 text-sm text-stone-600 no-underline transition-colors hover:text-stone-900 md:inline-flex" href="/login">
                    Sign in
                  </Link>
                  <Link className="btn-primary hidden items-center gap-1.5 rounded-full bg-stone-900 px-4 py-2 text-sm text-stone-50 no-underline hover:bg-stone-700 md:inline-flex" href="/admin-login">
                    <span>⚙</span>
                    <span>Admin</span>
                  </Link>
                </>
              )}

              <button
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
                className="p-2 -mr-2 text-stone-700 transition-colors hover:text-stone-900 lg:hidden"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                type="button"
              >
                {mobileMenuOpen ? '✕' : '☰'}
              </button>
            </div>
          </div>
        </div>

        <div className={`${mobileMenuOpen ? 'block' : 'hidden'} border-t border-stone-200 bg-stone-50 lg:hidden`}>
          <nav className="space-y-1 px-6 py-4" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                className={`block rounded-lg px-3 py-2.5 text-sm no-underline transition-colors ${
                  isActive(item.href) ? 'bg-stone-100 font-medium text-stone-900' : 'text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                }`}
                href={item.href}
                onClick={closeMobileMenu}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 space-y-1 border-t border-stone-200 pt-3">
              {user ? (
                <Link
                  className="block rounded-lg px-3 py-2.5 text-sm text-stone-700 no-underline transition-colors hover:bg-stone-100"
                  href={dashboardPath}
                  onClick={closeMobileMenu}
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link className="block rounded-lg px-3 py-2.5 text-sm text-stone-700 no-underline transition-colors hover:bg-stone-100 hover:text-stone-900" href="/login" onClick={closeMobileMenu}>
                    Sign in
                  </Link>
                  <Link className="block rounded-lg px-3 py-2.5 text-sm text-stone-700 no-underline transition-colors hover:bg-stone-100 hover:text-stone-900" href="/admin-login" onClick={closeMobileMenu}>
                    Admin login
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      </header>
      <main className="relative z-10 pb-12">
        <Component {...pageProps} />
      </main>
      <footer className="relative z-10 border-t border-stone-200/80 bg-white/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Alex Morgan — Crafted with React, Next.js, and Tailwind CSS.</p>
          <div className="flex items-center gap-5">
            <a className="transition-colors hover:text-stone-900" href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
            <a className="transition-colors hover:text-stone-900" href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="transition-colors hover:text-stone-900" href="mailto:hello@alexmorgan.dev">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MyApp(props: AppProps) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppLayout {...props} />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default MyApp;
