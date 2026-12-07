import Link from 'next/link';
import Hero from '../components/sections/Hero';
import ProjectsGrid from '../components/sections/ProjectsGrid';
import SkillsChart from '../components/sections/SkillsChart';
import { useBlogPosts } from '../hooks/useBlogPosts';
import { useProjects } from '../hooks/useProjects';

const HomePage = () => {
  const { blogPosts, loading: postsLoading } = useBlogPosts();
  const { projects, loading: projectsLoading } = useProjects();

  const highlightedProjects = projects.slice(0, 3);
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <div className="pb-10">
      <Hero />

      <section className="animate-fade-in border-y border-stone-200/80 bg-white/70 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
          {[
            { label: 'Years of Experience', value: '5+' },
            { label: 'Projects Delivered', value: projects.length ? `${projects.length}+` : '20+' },
            { label: 'Happy Clients', value: '50+' },
            { label: 'Blog Articles', value: blogPosts.length ? `${blogPosts.length}+` : '40+' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-stone-200/80 bg-white/90 p-5 text-center shadow-[0_8px_24px_-20px_rgba(28,25,23,0.55)]">
              <p className="font-display text-3xl text-stone-900 sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-stone-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <SkillsChart />
      <ProjectsGrid />

      <section className="animate-fade-in py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Journal & Insights</p>
              <h2 className="mt-2 font-display text-4xl text-stone-900 sm:text-5xl">Latest Blog Posts</h2>
            </div>
            <Link href="/blog" className="btn-primary inline-flex w-fit items-center rounded-full border border-stone-300 bg-white px-5 py-2 text-sm font-medium text-stone-700 no-underline hover:border-stone-900 hover:text-stone-900">
              Browse all posts
            </Link>
          </div>

          {postsLoading ? (
            <p className="rounded-3xl border border-stone-200 bg-white/80 p-6 text-stone-600">Loading blog posts...</p>
          ) : recentPosts.length === 0 ? (
            <p className="rounded-3xl border border-stone-200 bg-white/80 p-6 text-stone-600">Blog posts are temporarily unavailable.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {recentPosts.map((post) => (
                <article key={post.id} className="card-hover rounded-3xl border border-stone-200/80 bg-white/95 p-6 shadow-[0_14px_38px_-28px_rgba(28,25,23,0.55)] transition">
                  <p className="text-xs uppercase tracking-[0.18em] text-stone-500">Article #{post.id}</p>
                  <h3 className="mt-3 text-xl font-semibold text-stone-900">{post.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{post.content.slice(0, 180)}...</p>
                  <p className="mt-5 text-xs uppercase tracking-[0.16em] text-stone-500">
                    Updated {new Date(post.updatedAt).toLocaleDateString()}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="animate-fade-in pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-stone-200/80 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700 p-8 text-stone-100 shadow-[0_24px_70px_-38px_rgba(28,25,23,0.75)] sm:p-10">
            <p className="text-sm uppercase tracking-[0.2em] text-stone-300">Let&apos;s Build Something Exceptional</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Have a project in mind?</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-300 sm:text-base">
              I partner with startups and teams to ship polished, fast, and scalable digital products.
              Let&apos;s turn your idea into an experience your users will remember.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary rounded-full bg-white px-6 py-3 text-sm font-semibold text-stone-900 no-underline hover:bg-stone-100">
                Start a Conversation
              </Link>
              <Link href="/projects" className="btn-primary rounded-full border border-stone-300/60 bg-transparent px-6 py-3 text-sm font-semibold text-white no-underline hover:border-white">
                Explore Case Studies
              </Link>
            </div>
            {!projectsLoading && highlightedProjects.length > 0 && (
              <div className="mt-8 border-t border-stone-600/70 pt-6">
                <p className="text-xs uppercase tracking-[0.18em] text-stone-300">Featured Deliverables</p>
                <ul className="mt-3 grid gap-2 text-sm text-stone-200 sm:grid-cols-3">
                  {highlightedProjects.map((project) => (
                    <li key={project.id} className="rounded-xl border border-stone-600/60 bg-stone-800/40 px-4 py-3">{project.title}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
