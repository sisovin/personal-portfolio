import { useEffect, useState } from 'react';
import type { Skill } from '@personal-portfolio/shared';
import { authHeaders, requestApi } from '../lib/api';

type SkillFields = Pick<Skill, 'name' | 'level' | 'category'>;

export function useSkills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    requestApi<Skill[]>('/skills', { signal: controller.signal })
      .then(setSkills)
      .catch((err: Error) => {
        if (!controller.signal.aborted) setError(err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  async function createSkill(fields: SkillFields) {
    const skill = await requestApi<Skill>('/skills', {
      method: 'POST',
      headers: {
        ...authHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(fields),
    });
    setSkills((current) => [...current, skill]);
  }

  async function updateSkill(id: number, fields: SkillFields) {
    const skill = await requestApi<Skill>(`/skills/${id}`, {
      method: 'PATCH',
      headers: {
        ...authHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(fields),
    });
    setSkills((current) => current.map((entry) => (entry.id === id ? skill : entry)));
  }

  async function deleteSkill(id: number) {
    await requestApi<void>(`/skills/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    setSkills((current) => current.filter((entry) => entry.id !== id));
  }

  return { skills, loading, error, createSkill, updateSkill, deleteSkill };
}
