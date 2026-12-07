import { FormEvent, useState } from 'react';
import { useContactMessages } from '../hooks/useContactMessages';

export default function ContactPage() {
  const { sendMessage, loading } = useContactMessages();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const profile = {
    email: 'hello@alexmorgan.dev',
    phone: '+1 (415) 555-0132',
    location: 'San Francisco, CA',
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    const data = new FormData(event.currentTarget);
    const subject = String(data.get('subject') ?? '').trim();
    const projectType = String(data.get('projectType') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const payload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      message: `[Subject] ${subject}\n[Project Type] ${projectType}\n\n${message}`,
    };

    if (!payload.name || !payload.email || !subject || !projectType || !message) {
      setError('Please complete all fields.');
      return;
    }

    setError('');
    try {
      await sendMessage(payload);
      setSubmitted(true);
      event.currentTarget.reset();
    } catch {
      setError('Message could not be sent. Please try again.');
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-6 pb-20 pt-16 lg:px-10">
      <section className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="mb-3 text-xs uppercase tracking-widest text-stone-500">Contact</div>
          <h1 className="font-display mb-6 text-5xl leading-[0.95] text-stone-900 sm:text-6xl lg:text-7xl">
            Let&apos;s talk<span className="text-brand-600">.</span>
          </h1>
          <p className="mb-10 text-lg leading-relaxed text-stone-600">
            Have a project in mind, a question, or just want to say hello? I&apos;d love to hear from you. I typically respond within 24 hours.
          </p>

          <div className="mb-10 space-y-5">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-100 text-stone-600">✉</div>
              <div>
                <div className="mb-1 text-xs uppercase tracking-widest text-stone-500">Email</div>
                <a className="text-stone-900 hover:text-brand-600" href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-100 text-stone-600">☎</div>
              <div>
                <div className="mb-1 text-xs uppercase tracking-widest text-stone-500">Phone</div>
                <a className="text-stone-900 hover:text-brand-600" href={`tel:${profile.phone}`}>{profile.phone}</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-100 text-stone-600">⌂</div>
              <div>
                <div className="mb-1 text-xs uppercase tracking-widest text-stone-500">Location</div>
                <div className="text-stone-900">{profile.location}</div>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-3 text-xs uppercase tracking-widest text-stone-500">Elsewhere</div>
            <div className="flex gap-2">
              {['GH', 'IN', 'X', 'BE'].map((item) => (
                <span key={item} className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-900 hover:text-stone-50">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm sm:p-10" onSubmit={submit}>
            <h3 className="font-display mb-6 text-3xl">Send a message</h3>
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-widest text-stone-500">Name</span>
                <input className="input-field w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 outline-none focus:bg-white" name="name" placeholder="Your name" required />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-widest text-stone-500">Email</span>
                <input className="input-field w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 outline-none focus:bg-white" name="email" type="email" placeholder="you@example.com" required />
              </label>
            </div>
            <label className="mb-4 block">
              <span className="mb-2 block text-xs uppercase tracking-widest text-stone-500">Subject</span>
              <input className="input-field w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 outline-none focus:bg-white" name="subject" placeholder="What's this about?" required />
            </label>
            <label className="mb-4 block">
              <span className="mb-2 block text-xs uppercase tracking-widest text-stone-500">Project type</span>
              <select className="input-field w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 outline-none focus:bg-white" name="projectType" defaultValue="Product Design">
                <option>Product Design</option>
                <option>Design Engineering</option>
                <option>Design System</option>
                <option>Consulting</option>
                <option>Speaking</option>
                <option>Other</option>
              </select>
            </label>
            <label className="mb-6 block">
              <span className="mb-2 block text-xs uppercase tracking-widest text-stone-500">Message</span>
              <textarea className="input-field w-full resize-none rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 outline-none focus:bg-white" name="message" rows={5} placeholder="Tell me about your project..." required />
            </label>
            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
            {submitted && <p className="mb-4 text-sm text-emerald-700">Thanks! Your message has been sent.</p>}
            <button
              className="btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm text-stone-50 disabled:cursor-not-allowed disabled:opacity-70"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Sending…' : 'Send message'} <span>→</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
