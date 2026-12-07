import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { useProjects } from '../../hooks/useProjects';
import Dialog from '../ui/Dialog';

export default function ProjectsGrid({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const { projects, loading, error } = useProjects();
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [filter, setFilter] = useState<string>('');
  const Heading = headingLevel;
  const ProjectHeading = headingLevel === 'h1' ? 'h2' : 'h2';
  const handleFilterChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFilter(event.target.value);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(filter.toLowerCase())
  );

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  const artGradients = [
    'from-brand-200 via-brand-400 to-brand-700',
    'from-stone-200 via-stone-400 to-stone-700',
    'from-amber-200 via-orange-400 to-red-600',
    'from-blue-200 via-indigo-400 to-violet-600',
  ];

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
      <div className="mb-12">
        <p className="mb-3 text-xs uppercase tracking-widest text-stone-500">Archive</p>
        <Heading className="font-display mb-4 text-5xl leading-[0.95] text-stone-900 sm:text-6xl lg:text-7xl">
          Projects<span className="text-brand-600">.</span>
        </Heading>
        <p className="max-w-xl text-lg text-stone-600">A curated collection of work spanning product design, engineering, and everything in between.</p>
      </div>

      <input
        className="input-field w-full rounded-full border border-stone-300 bg-stone-50 px-5 py-3 text-sm text-stone-700 outline-none md:max-w-md"
        type="text"
        placeholder="Filter projects"
        aria-label="Filter projects"
        value={filter}
        onChange={handleFilterChange}
      />
      {loading && <p className="mt-5 text-sm text-stone-500">Loading projects…</p>}
      {error && <p className="mt-5 text-sm text-red-600">Projects are temporarily unavailable.</p>}
      {!loading && !error && filteredProjects.length === 0 && <p className="mt-5 text-sm text-stone-500">No projects found.</p>}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <article key={project.id} className="project-card group card-hover block">
            <button className="w-full cursor-pointer text-left" onClick={() => setSelectedProject(project)} type="button">
              <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-2xl bg-stone-100">
                <div className={`placeholder-art absolute inset-0 bg-gradient-to-br ${artGradients[index % artGradients.length]}`} />
                <div className="overlay absolute inset-0 flex items-center justify-center bg-stone-900/20 opacity-0">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-stone-50 text-lg text-stone-900 opacity-0 transition-opacity group-hover:opacity-100">
                    ↗
                  </div>
                </div>
              </div>
              <div className="mb-2 flex items-start justify-between gap-4">
                <div>
                  <p className="mb-1 text-xs text-stone-500">Case Study · {2020 + (project.id % 6)}</p>
                  <ProjectHeading className="font-display text-3xl text-stone-900 transition-colors group-hover:text-brand-600">
                    {project.title}
                  </ProjectHeading>
                </div>
                <span className="mt-2 text-stone-400 transition-all group-hover:translate-x-1 group-hover:text-stone-900">→</span>
              </div>
              <p className="mb-4 text-stone-600">{project.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {['Design', 'Engineering', 'Web'].map((tag) => (
                  <span key={tag} className="rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-600">{tag}</span>
                ))}
              </div>
            </button>
          </article>
        ))}
      </div>
      <Dialog isOpen={selectedProject !== null} title={selectedProject?.title} onClose={handleCloseModal}>
        <p>{selectedProject?.content || selectedProject?.description}</p>
      </Dialog>
    </section>
  );
}
