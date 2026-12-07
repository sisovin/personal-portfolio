import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/router';
import type { Project } from '@personal-portfolio/shared/types/project';
import Button from '../../../components/ui/Button';
import Dialog from '../../../components/ui/Dialog';
import Form from '../../../components/ui/Form';
import { useProjects } from '../../../hooks/useProjects';
import { useUserProfile } from '../../../hooks/useUserProfile';

export default function AdminProjects() {
  const router = useRouter();
  const { user, loading: authLoading } = useUserProfile();
  const { projects, loading, error, createProject, updateProject, deleteProject } = useProjects();
  const [editor, setEditor] = useState<{ project: Project | null } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      void router.replace('/dashboard/login');
    }
  }, [authLoading, router, user]);

  async function saveProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor || submitting) return;

    const data = new FormData(event.currentTarget);
    const fields = {
      title: String(data.get('title') ?? '').trim(),
      description: String(data.get('description') ?? '').trim(),
    };
    if (!fields.title || !fields.description) {
      setActionError('Enter a title and description.');
      return;
    }

    setSubmitting(true);
    setActionError('');
    try {
      if (editor.project) await updateProject(editor.project.id, fields);
      else await createProject(fields);
      setEditor(null);
    } catch {
      setActionError('Unable to save the project.');
    } finally {
      setSubmitting(false);
    }
  }

  async function removeProject(id: number) {
    if (submitting) return;
    setSubmitting(true);
    setActionError('');
    try {
      await deleteProject(id);
    } catch {
      setActionError('Unable to delete the project.');
    } finally {
      setSubmitting(false);
    }
  }

  if (authLoading || !user) return <p>Loading...</p>;

  return (
    <div>
      <header className="p-4 bg-gray-800 text-white flex justify-between items-center">
        <h1>Project Management</h1>
        <Button onClick={() => router.push('/dashboard')}>Back to Dashboard</Button>
      </header>
      <main className="p-4">
        <Button disabled={submitting} onClick={() => { setActionError(''); setEditor({ project: null }); }}>
          Create New Project
        </Button>
        {loading && <p role="status">Loading projects…</p>}
        {error && <p role="status">Projects are temporarily unavailable.</p>}
        {!editor && actionError && <p role="alert">{actionError}</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div key={project.id} className="border p-4 rounded">
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <Button disabled={submitting} onClick={() => { setActionError(''); setEditor({ project }); }}>
                Edit
              </Button>
              <Button disabled={submitting} onClick={() => removeProject(project.id)}>Delete</Button>
            </div>
          ))}
        </div>
      </main>
      <Dialog
        isOpen={editor !== null}
        title={editor?.project ? 'Edit project' : 'Create project'}
        onClose={() => { if (!submitting) setEditor(null); }}
      >
        {editor && (
          <Form key={editor.project?.id ?? 'new'} onSubmit={saveProject}>
            <label>
              Title
              <input name="title" required defaultValue={editor.project?.title} />
            </label>
            <label>
              Description
              <textarea name="description" required defaultValue={editor.project?.description} />
            </label>
            {actionError && <p role="alert">{actionError}</p>}
            <Button type="submit" disabled={submitting}>Save</Button>
          </Form>
        )}
      </Dialog>
    </div>
  );
}
