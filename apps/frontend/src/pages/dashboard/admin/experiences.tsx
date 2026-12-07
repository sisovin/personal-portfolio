import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import type { Experience } from '@personal-portfolio/shared';
import Button from '../../../components/ui/Button';
import Dialog from '../../../components/ui/Dialog';
import Form from '../../../components/ui/Form';
import { useExperiences } from '../../../hooks/useExperiences';
import { useUserProfile } from '../../../hooks/useUserProfile';

type ExperienceFormFields = Pick<Experience, 'company' | 'role' | 'description'> & {
  startDate: string;
  endDate?: string;
};

function toDateInput(value: Date | string | null | undefined): string {
  if (!value) return '';
  return new Date(value).toISOString().slice(0, 10);
}

export default function ExperienceAdminPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useUserProfile();
  const { experiences, loading, error, createExperience, updateExperience, deleteExperience } = useExperiences();
  const [editor, setEditor] = useState<{ experience: Experience | null } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      void router.replace('/dashboard/login');
    }
  }, [authLoading, router, user]);

  async function saveExperience(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor || submitting) return;

    const data = new FormData(event.currentTarget);
    const fields: ExperienceFormFields = {
      company: String(data.get('company') ?? '').trim(),
      role: String(data.get('role') ?? '').trim(),
      description: String(data.get('description') ?? '').trim(),
      startDate: String(data.get('startDate') ?? '').trim(),
      endDate: String(data.get('endDate') ?? '').trim() || undefined,
    };

    if (!fields.company || !fields.role || !fields.description || !fields.startDate) {
      setActionError('Please complete all required fields.');
      return;
    }

    setSubmitting(true);
    setActionError('');
    try {
      if (editor.experience) await updateExperience(editor.experience.id, fields);
      else await createExperience(fields);
      setEditor(null);
    } catch {
      setActionError('Unable to save the experience entry.');
    } finally {
      setSubmitting(false);
    }
  }

  async function removeExperience(id: number) {
    if (submitting) return;
    setSubmitting(true);
    setActionError('');
    try {
      await deleteExperience(id);
    } catch {
      setActionError('Unable to delete the experience entry.');
    } finally {
      setSubmitting(false);
    }
  }

  if (authLoading || !user) return <p>Loading...</p>;

  return (
    <div>
      <header className="flex items-center justify-between bg-slate-900 p-4 text-white">
        <h1>Experience Management</h1>
        <Button onClick={() => router.push('/dashboard')}>Back to Dashboard</Button>
      </header>
      <main className="p-4">
        <Button
          disabled={submitting}
          onClick={() => {
            setActionError('');
            setEditor({ experience: null });
          }}
        >
          Add Experience
        </Button>
        {loading && <p role="status">Loading experiences…</p>}
        {error && <p role="status">Experience entries are temporarily unavailable.</p>}
        {!editor && actionError && <p role="alert">{actionError}</p>}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {experiences.map((experience) => (
            <article key={experience.id} className="rounded-lg border border-slate-200 p-4">
              <h2 className="text-xl font-semibold">{experience.role}</h2>
              <p className="font-medium">{experience.company}</p>
              <p className="text-sm text-slate-600">
                {new Date(experience.startDate).toLocaleDateString()} -{' '}
                {experience.endDate ? new Date(experience.endDate).toLocaleDateString() : 'Present'}
              </p>
              <p className="mt-2">{experience.description}</p>
              <div className="mt-4 flex gap-2">
                <Button
                  disabled={submitting}
                  onClick={() => {
                    setActionError('');
                    setEditor({ experience });
                  }}
                >
                  Edit
                </Button>
                <Button variant="danger" disabled={submitting} onClick={() => removeExperience(experience.id)}>
                  Delete
                </Button>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Dialog
        isOpen={editor !== null}
        title={editor?.experience ? 'Edit experience' : 'Add experience'}
        onClose={() => {
          if (!submitting) setEditor(null);
        }}
      >
        {editor && (
          <Form key={editor.experience?.id ?? 'new'} className="space-y-3 p-2" onSubmit={saveExperience}>
            <label className="block">
              <span className="mb-1 block">Company</span>
              <input
                className="w-full rounded border px-3 py-2"
                name="company"
                required
                defaultValue={editor.experience?.company}
              />
            </label>
            <label className="block">
              <span className="mb-1 block">Role</span>
              <input className="w-full rounded border px-3 py-2" name="role" required defaultValue={editor.experience?.role} />
            </label>
            <label className="block">
              <span className="mb-1 block">Description</span>
              <textarea
                className="w-full rounded border px-3 py-2"
                name="description"
                rows={4}
                required
                defaultValue={editor.experience?.description}
              />
            </label>
            <label className="block">
              <span className="mb-1 block">Start date</span>
              <input
                className="w-full rounded border px-3 py-2"
                type="date"
                name="startDate"
                required
                defaultValue={toDateInput(editor.experience?.startDate)}
              />
            </label>
            <label className="block">
              <span className="mb-1 block">End date (optional)</span>
              <input
                className="w-full rounded border px-3 py-2"
                type="date"
                name="endDate"
                defaultValue={toDateInput(editor.experience?.endDate)}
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
