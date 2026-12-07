import { useExperiences } from '../hooks/useExperiences';

export default function ExperiencesPage() {
  const { experiences, loading, error } = useExperiences();

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16 lg:px-10 lg:py-20">
      <h1 className="font-display text-5xl text-stone-900 sm:text-6xl">Experiences</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-600">Professional roles and product work highlights.</p>

      {loading && <p className="mt-6 text-sm text-stone-500">Loading experiences…</p>}
      {error && <p className="mt-6 text-sm text-red-600">Experiences are temporarily unavailable.</p>}
      {!loading && !error && experiences.length === 0 && <p className="mt-6 text-sm text-stone-500">No experiences added yet.</p>}

      <ul className="mt-8 space-y-4">
        {experiences.map((experience) => (
          <li key={experience.id} className="card-hover rounded-2xl border border-stone-200 bg-stone-50 p-6">
            <h2 className="text-xl font-semibold text-stone-900">{experience.role}</h2>
            <p className="mt-1 text-sm font-medium text-stone-700">{experience.company}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-stone-500">
              {new Date(experience.startDate).toLocaleDateString()} —{' '}
              {experience.endDate ? new Date(experience.endDate).toLocaleDateString() : 'Present'}
            </p>
            <p className="mt-3 text-sm leading-7 text-stone-600">{experience.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
