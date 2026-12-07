import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import type { BlogPost } from '@personal-portfolio/shared/types/blog';
import Button from '../../../components/ui/Button';
import Dialog from '../../../components/ui/Dialog';
import Form from '../../../components/ui/Form';
import { useBlogPosts } from '../../../hooks/useBlogPosts';
import { useUserProfile } from '../../../hooks/useUserProfile';

export default function BlogManagement() {
  const router = useRouter();
  const { user, loading: authLoading } = useUserProfile();
  const { blogPosts, loading, error, createBlogPost, updateBlogPost, deleteBlogPost } = useBlogPosts();
  const [editor, setEditor] = useState<{ post: BlogPost | null } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      void router.replace('/dashboard/login');
    }
  }, [authLoading, router, user]);

  async function savePost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor || submitting) return;

    const data = new FormData(event.currentTarget);
    const fields = {
      title: String(data.get('title') ?? '').trim(),
      content: String(data.get('content') ?? '').trim(),
    };

    if (!fields.title || !fields.content) {
      setActionError('Enter a title and content.');
      return;
    }

    setSubmitting(true);
    setActionError('');
    try {
      if (editor.post) await updateBlogPost(editor.post.id, fields);
      else await createBlogPost(fields);
      setEditor(null);
    } catch {
      setActionError('Unable to save the blog post.');
    } finally {
      setSubmitting(false);
    }
  }

  async function removePost(id: number) {
    if (submitting) return;
    setSubmitting(true);
    setActionError('');
    try {
      await deleteBlogPost(id);
    } catch {
      setActionError('Unable to delete the blog post.');
    } finally {
      setSubmitting(false);
    }
  }

  if (authLoading || !user) return <p>Loading...</p>;

  return (
    <div>
      <header className="flex items-center justify-between bg-slate-900 p-4 text-white">
        <h1>Blog Post Management</h1>
        <Button onClick={() => router.push('/dashboard')}>Back to Dashboard</Button>
      </header>
      <main className="p-4">
        <Button
          disabled={submitting}
          onClick={() => {
            setActionError('');
            setEditor({ post: null });
          }}
        >
          Create New Post
        </Button>
        {loading && <p role="status">Loading blog posts…</p>}
        {error && <p role="status">Blog posts are temporarily unavailable.</p>}
        {!editor && actionError && <p role="alert">{actionError}</p>}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article key={post.id} className="rounded-lg border border-slate-200 p-4">
              <h2 className="text-xl font-semibold">{post.title}</h2>
              <p className="mt-2 text-sm text-slate-700 line-clamp-4">{post.content}</p>
              <div className="mt-4 flex gap-2">
                <Button
                  disabled={submitting}
                  onClick={() => {
                    setActionError('');
                    setEditor({ post });
                  }}
                >
                  Edit
                </Button>
                <Button variant="danger" disabled={submitting} onClick={() => removePost(post.id)}>
                  Delete
                </Button>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Dialog
        isOpen={editor !== null}
        title={editor?.post ? 'Edit blog post' : 'Create blog post'}
        onClose={() => {
          if (!submitting) setEditor(null);
        }}
      >
        {editor && (
          <Form key={editor.post?.id ?? 'new'} className="space-y-3 p-2" onSubmit={savePost}>
            <label className="block">
              <span className="mb-1 block">Title</span>
              <input className="w-full rounded border px-3 py-2" name="title" required defaultValue={editor.post?.title} />
            </label>
            <label className="block">
              <span className="mb-1 block">Content</span>
              <textarea
                className="w-full rounded border px-3 py-2"
                name="content"
                required
                rows={8}
                defaultValue={editor.post?.content}
              />
            </label>
            {actionError && <p role="alert">{actionError}</p>}
            <Button type="submit" disabled={submitting}>
              Save
            </Button>
          </Form>
        )}
      </Dialog>
    </div>
  );
}
