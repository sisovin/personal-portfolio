import React from 'react';
import { useRouter } from 'next/router';

const Hero: React.FC = () => {
  const router = useRouter();

  return (
    <section className="mesh-bg grain relative overflow-hidden border-b border-stone-200/80">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-24 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-28">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.24em] text-stone-500">Product Designer & Creative Developer</p>
          <h1 className="font-display mt-6 text-5xl leading-[1.05] text-stone-900 sm:text-6xl lg:text-7xl">
            Thoughtful digital products with elegant interaction.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">
            I design and build polished web experiences across product, interface systems, and content platforms.
            This portfolio is powered by a full-stack CMS so every section stays fresh and easy to manage.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              className="rounded-full bg-stone-900 px-6 py-3 text-sm text-stone-50 transition hover:-translate-y-0.5 hover:bg-brand-600"
              onClick={() => void router.push('/projects')}
              type="button"
            >
              Explore projects
            </button>
            <button
              className="rounded-full border border-stone-300 px-6 py-3 text-sm text-stone-700 transition hover:-translate-y-0.5 hover:border-stone-900 hover:text-stone-900"
              onClick={() => void router.push('/contact')}
              type="button"
            >
              Start a conversation
            </button>
          </div>
        </div>
        <div className="w-full max-w-sm rounded-3xl border border-stone-200 bg-stone-50/90 p-6 shadow-sm backdrop-blur">
          <p className="text-xs uppercase tracking-[0.18em] text-stone-500">Now</p>
          <h2 className="font-display mt-3 text-3xl text-stone-900">Available for selected projects</h2>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            Helping startups and teams shape premium digital products from concept to production.
          </p>
          <p className="mt-4 text-sm text-stone-500">Based in Lisbon, working worldwide.</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
