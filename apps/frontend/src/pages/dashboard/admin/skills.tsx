import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import type { Skill } from '@personal-portfolio/shared';
import Button from '../../../components/ui/Button';
import Dialog from '../../../components/ui/Dialog';
import Form from '../../../components/ui/Form';
import { useSkills } from '../../../hooks/useSkills';
import { useUserProfile } from '../../../hooks/useUserProfile';

export default function SkillsAdminPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useUserProfile();
  const { skills, loading, error, createSkill, updateSkill, deleteSkill } = useSkills();
  const [editor, setEditor] = useState<{ skill: Skill | null } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      void router.replace('/dashboard/login');
    }
  }, [authLoading, router, user]);

  async function saveSkill(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor || submitting) return;

    const data = new FormData(event.currentTarget);
    const fields = {
      name: String(data.get('name') ?? '').trim(),
      category: String(data.get('category') ?? '').trim(),
      level: Number(data.get('level')),
    };

    if (!fields.name || !fields.category || Number.isNaN(fields.level)) {
      setActionError('Enter a valid name, category, and level.');
      return;
    }

    setSubmitting(true);
    setActionError('');
    try {
      if (editor.skill) await updateSkill(editor.skill.id, fields);
      else await createSkill(fields);
      setEditor(null);
    } catch {
      setActionError('Unable to save the skill.');
    } finally {
      setSubmitting(false);
    }
  }

  async function removeSkill(id: number) {
    if (submitting) return;
    setSubmitting(true);
    setActionError('');
    try {
      await deleteSkill(id);
    } catch {
      setActionError('Unable to delete the skill.');
    } finally {
      setSubmitting(false);
    }
  }

  if (authLoading || !user) return <p>Loading...</p>;

  return (
    <div>
      <header className="flex items-center justify-between bg-slate-900 p-4 text-white">
        <h1>Skills Management</h1>
        <Button onClick={() => router.push('/dashboard')}>Back to Dashboard</Button>
      </header>
      <main className="p-4">
        <Button
          disabled={submitting}
          onClick={() => {
            setActionError('');
            setEditor({ skill: null });
          }}
        >
          Add Skill
        </Button>
        {loading && <p role="status">Loading skills…</p>}
        {error && <p role="status">Skills are temporarily unavailable.</p>}
        {!editor && actionError && <p role="alert">{actionError}</p>}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {skills.map((skill) => (
            <article key={skill.id} className="rounded-lg border border-slate-200 p-4">
              <h2 className="text-xl font-semibold">{skill.name}</h2>
              <p>{skill.category}</p>
              <p>Level: {skill.level}%</p>
              <div className="mt-4 flex gap-2">
                <Button
                  disabled={submitting}
                  onClick={() => {
                    setActionError('');
                    setEditor({ skill });
                  }}
                >
                  Edit
                </Button>
                <Button variant="danger" disabled={submitting} onClick={() => removeSkill(skill.id)}>
                  Delete
                </Button>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Dialog
        isOpen={editor !== null}
        title={editor?.skill ? 'Edit skill' : 'Add skill'}
        onClose={() => {
          if (!submitting) setEditor(null);
        }}
      >
        {editor && (
          <Form key={editor.skill?.id ?? 'new'} className="space-y-3 p-2" onSubmit={saveSkill}>
            <label className="block">
              <span className="mb-1 block">Name</span>
              <input className="w-full rounded border px-3 py-2" name="name" required defaultValue={editor.skill?.name} />
            </label>
            <label className="block">
              <span className="mb-1 block">Category</span>
              <input
                className="w-full rounded border px-3 py-2"
                name="category"
                required
                defaultValue={editor.skill?.category}
              />
            </label>
            <label className="block">
              <span className="mb-1 block">Level (0-100)</span>
              <input
                className="w-full rounded border px-3 py-2"
                name="level"
                required
                type="number"
                min={0}
                max={100}
                defaultValue={editor.skill?.level ?? 80}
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
