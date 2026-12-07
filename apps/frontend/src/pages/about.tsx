import { useExperiences } from '../hooks/useExperiences';
import { useSkills } from '../hooks/useSkills';

export default function AboutPage() {
  const { experiences, loading: experiencesLoading, error: experiencesError } = useExperiences();
  const { skills, loading: skillsLoading, error: skillsError } = useSkills();

  return (
    <div className="mx-auto w-full max-w-7xl space-y-12 px-6 py-16 lg:px-10 lg:py-20">
      <section className="rounded-3xl border border-stone-200 bg-stone-50 p-8 lg:p-10">
        <h1 className="font-display text-5xl text-stone-900 sm:text-6xl">About</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-600">
          I build calm, high-performing digital products at the intersection of design and software engineering.
          My focus is on clear information architecture, nuanced interaction, and maintainable delivery systems.
        </p>
      </section>

      <section className="rounded-3xl border border-stone-200 bg-stone-50 p-8 lg:p-10">
        <h2 className="font-display text-4xl text-stone-900">Experience</h2>
        {experiencesLoading && <p className="mt-3 text-sm text-stone-500">Loading experience…</p>}
        {experiencesError && <p className="mt-3 text-sm text-red-600">Experience is temporarily unavailable.</p>}
        {!experiencesLoading && !experiencesError && experiences.length === 0 && (
          <p className="mt-3 text-sm text-stone-500">No experience entries yet.</p>
        )}
        <ul className="mt-6 space-y-4">
          {experiences.map((experience) => (
            <li key={experience.id} className="rounded-2xl border border-stone-200 p-5">
              <h3 className="text-xl font-semibold text-stone-900">{experience.role}</h3>
              <p className="font-medium text-stone-700">{experience.company}</p>
              <p className="text-sm text-stone-500">
                {new Date(experience.startDate).toLocaleDateString()} -{' '}
                {experience.endDate ? new Date(experience.endDate).toLocaleDateString() : 'Present'}
              </p>
              <p className="mt-2 text-sm leading-7 text-stone-600">{experience.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl border border-stone-200 bg-stone-50 p-8 lg:p-10">
        <h2 className="font-display text-4xl text-stone-900">Skills</h2>
        {skillsLoading && <p className="mt-3 text-sm text-stone-500">Loading skills…</p>}
        {skillsError && <p className="mt-3 text-sm text-red-600">Skills are temporarily unavailable.</p>}
        {!skillsLoading && !skillsError && skills.length === 0 && <p className="mt-3 text-sm text-stone-500">No skills added yet.</p>}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {skills.map((skill) => (
            <article key={skill.id} className="rounded-2xl border border-stone-200 p-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-semibold text-stone-900">{skill.name}</h3>
                <span className="text-sm text-stone-600">{skill.level}%</span>
              </div>
              <p className="mb-2 text-sm text-stone-600">{skill.category}</p>
              <div className="h-2 overflow-hidden rounded-full bg-stone-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-300 via-brand-500 to-brand-700"
                  style={{ width: `${Math.min(Math.max(skill.level, 0), 100)}%` }}
                />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
