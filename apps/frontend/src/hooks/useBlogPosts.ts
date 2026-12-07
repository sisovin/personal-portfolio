import { useState, useEffect } from 'react';
import type { BlogPost } from '@personal-portfolio/shared/types/blog';
import { requestApi } from '../lib/api';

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

  return { blogPosts, loading, error };
};
