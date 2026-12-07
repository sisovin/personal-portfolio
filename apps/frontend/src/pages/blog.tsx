import { useState } from 'react';
import type { BlogPost } from '@personal-portfolio/shared/types/blog';
import Dialog from '../components/ui/Dialog';
import { useBlogPosts } from '../hooks/useBlogPosts';

export default function BlogPage() {
  const { blogPosts, loading, error } = useBlogPosts();
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [filter, setFilter] = useState('');
  const visiblePosts = blogPosts.filter((post) => post.title.toLowerCase().includes(filter.toLowerCase()));

  const getReadTime = (content: string) => {
    const words = content.trim().split(/\s+/).length;
    return Math.max(2, Math.round(words / 180));
  };

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16 lg:px-10 lg:py-20">
      <div className="mb-12">
        <p className="mb-3 text-xs uppercase tracking-widest text-stone-500">Journal</p>
        <h1 className="font-display mb-4 text-5xl leading-[0.95] text-stone-900 sm:text-6xl lg:text-7xl">
          Writing<span className="text-brand-600">.</span>
        </h1>
        <p className="max-w-xl text-lg text-stone-600">Notes on engineering, design, and the craft of building things for the web.</p>
      </div>
      <input
        className="input-field w-full rounded-full border border-stone-300 bg-stone-50 px-5 py-3 text-sm text-stone-700 outline-none md:max-w-md"
        type="search"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
        aria-label="Filter blog posts"
        placeholder="Filter blog posts"
      />
      {loading && <p className="mt-5 text-sm text-stone-500">Loading blog posts…</p>}
      {error && <p className="mt-5 text-sm text-red-600">Blog posts are temporarily unavailable.</p>}
      {!loading && !error && visiblePosts.length === 0 && <p className="mt-5 text-sm text-stone-500">No blog posts found.</p>}
      <div className="mt-8 divide-y divide-stone-200">
        {visiblePosts.map((post, index) => (
          <button
            key={post.id}
            aria-label={`Read ${post.title}`}
            className="group animate-slide-up block w-full cursor-pointer py-8 text-left"
            style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'backwards' }}
            onClick={() => setSelectedPost(post)}
            type="button"
          >
            <div className="grid items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-3">
                <time className="text-sm text-stone-500">{new Date(post.createdAt).toLocaleDateString()}</time>
                <div className="mt-1 flex items-center gap-1 text-xs text-stone-400">
                  <span>⏱</span>
                  <span>{getReadTime(post.content)} min read</span>
                </div>
              </div>
              <div className="md:col-span-9">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-display text-3xl transition-colors group-hover:text-brand-600 sm:text-4xl">{post.title}</h2>
                  <span className="mt-2 shrink-0 text-stone-400 transition-all group-hover:translate-x-1 group-hover:text-stone-900">→</span>
                </div>
                <p className="mb-3 mt-2 text-stone-600">{post.content.slice(0, 170)}...</p>
                <div className="flex gap-1.5">
                  {['insight', 'craft', 'web'].map((tag) => (
                    <span key={tag} className="rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-600">#{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
      <Dialog isOpen={selectedPost !== null} title={selectedPost?.title} onClose={() => setSelectedPost(null)}>
        <p>{selectedPost?.content}</p>
      </Dialog>
    </main>
  );
}
