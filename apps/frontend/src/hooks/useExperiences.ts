import { useEffect, useState } from 'react';
import type { Experience } from '@personal-portfolio/shared';
import { authHeaders, requestApi } from '../lib/api';

type ExperienceFields = Pick<Experience, 'company' | 'role' | 'description'> & {
  startDate: string;
  endDate?: string;
};

export function useExperiences() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    requestApi<Experience[]>('/experiences', { signal: controller.signal })
      .then(setExperiences)
      .catch((err: Error) => {
        if (!controller.signal.aborted) setError(err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  async function createExperience(fields: ExperienceFields) {
    const experience = await requestApi<Experience>('/experiences', {
      method: 'POST',
      headers: {
        ...authHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(fields),
    });
    setExperiences((current) => [...current, experience]);
  }

  async function updateExperience(id: number, fields: ExperienceFields) {
    const experience = await requestApi<Experience>(`/experiences/${id}`, {
      method: 'PATCH',
      headers: {
        ...authHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(fields),
    });
    setExperiences((current) => current.map((entry) => (entry.id === id ? experience : entry)));
  }

  async function deleteExperience(id: number) {
    await requestApi<void>(`/experiences/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    setExperiences((current) => current.filter((entry) => entry.id !== id));
  }

  return { experiences, loading, error, createExperience, updateExperience, deleteExperience };
}
