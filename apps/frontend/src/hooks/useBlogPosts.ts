import { useState, useEffect } from 'react';
import type { BlogPost } from '@personal-portfolio/shared/types/blog';
import { authHeaders, requestApi } from '../lib/api';

export const useBlogPosts = () => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    requestApi<BlogPost[]>('/catalog/blog', { signal: controller.signal })
      .then(setBlogPosts)
      .catch((err: Error) => {
        if (!controller.signal.aborted) setError(err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  async function createBlogPost(fields: Pick<BlogPost, 'title' | 'content'>) {
    const post = await requestApi<BlogPost>('/blog', {
      method: 'POST',
      headers: {
        ...authHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(fields),
    });
    setBlogPosts((current) => [...current, post]);
  }

  async function updateBlogPost(id: number, fields: Pick<BlogPost, 'title' | 'content'>) {
    const post = await requestApi<BlogPost>(`/blog/${id}`, {
      method: 'PATCH',
      headers: {
        ...authHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(fields),
    });
    setBlogPosts((current) => current.map((entry) => (entry.id === id ? post : entry)));
  }

  async function deleteBlogPost(id: number) {
    await requestApi<void>(`/blog/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    setBlogPosts((current) => current.filter((entry) => entry.id !== id));
  }

  return { blogPosts, loading, error, createBlogPost, updateBlogPost, deleteBlogPost };
};
