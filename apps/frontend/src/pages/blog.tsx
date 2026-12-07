import { useState } from 'react';
import type { BlogPost } from '@personal-portfolio/shared/types/blog';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Dialog from '../components/ui/Dialog';
import { useBlogPosts } from '../hooks/useBlogPosts';

export default function BlogPage() {
  const { blogPosts, loading, error } = useBlogPosts();
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [filter, setFilter] = useState('');
  const visiblePosts = blogPosts.filter((post) => post.title.toLowerCase().includes(filter.toLowerCase()));

  return (
    <main>
      <h1>Blog</h1>
      <input
        type="search"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
        aria-label="Filter blog posts"
        placeholder="Filter blog posts"
      />
      {loading && <p role="status">Loading blog posts…</p>}
      {error && <p role="status">Blog posts are temporarily unavailable.</p>}
      {!loading && !error && visiblePosts.length === 0 && <p>No blog posts found.</p>}
      {visiblePosts.map((post) => (
        <Card key={post.id}>
          <h2>{post.title}</h2>
          <Button aria-label={`Read ${post.title}`} onClick={() => setSelectedPost(post)}>
            Read post
          </Button>
        </Card>
      ))}
      <Dialog isOpen={selectedPost !== null} title={selectedPost?.title} onClose={() => setSelectedPost(null)}>
        <p>{selectedPost?.content}</p>
      </Dialog>
    </main>
  );
}
