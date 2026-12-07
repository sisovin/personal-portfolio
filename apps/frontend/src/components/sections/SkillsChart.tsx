import { useSkills } from '../../hooks/useSkills';

const SkillsChart = () => {
  const { skills, loading, error } = useSkills();

  return (
    <section className="border-y border-stone-200 bg-stone-100/50">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-5xl text-stone-900 sm:text-6xl">Skills</h2>
          <p className="max-w-md text-sm leading-6 text-stone-600">Tools and technologies I rely on to ship polished products.</p>
        </div>
        {loading && <p className="text-sm text-stone-500">Loading skills…</p>}
        {error && <p className="text-sm text-red-600">Skills are temporarily unavailable.</p>}
        {!loading && !error && skills.length === 0 && <p className="text-sm text-stone-500">No skills added yet.</p>}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skills.map((skill) => (
            <article key={skill.id} className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-stone-900">{skill.name}</h3>
                <span className="text-sm text-stone-600">{skill.level}%</span>
              </div>
              <p className="mb-4 text-xs uppercase tracking-[0.15em] text-stone-500">{skill.category}</p>
              <div className="h-2 overflow-hidden rounded-full bg-stone-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-300 via-brand-500 to-brand-700"
                  style={{ width: `${Math.min(Math.max(skill.level, 0), 100)}%` }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsChart;
