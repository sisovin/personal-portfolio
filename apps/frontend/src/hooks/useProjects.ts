import { useState, useEffect } from 'react';
import type { Project } from '@personal-portfolio/shared/types/project';
import { authHeaders, requestApi } from '../lib/api';

type ProjectFields = Pick<Project, 'title' | 'description'>;
type ListedProject = Project & { content?: string };

export const useProjects = () => {
  const [projects, setProjects] = useState<ListedProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    requestApi<ListedProject[]>('/catalog/projects', { signal: controller.signal })
      .then(setProjects)
      .catch((err: Error) => {
        if (!controller.signal.aborted) setError(err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  async function createProject(fields: ProjectFields) {
    const project = await requestApi<Project>('/projects', {
      method: 'POST',
      headers: {
        ...authHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(fields),
    });
    setProjects((current) => [...current, project]);
  }

  async function updateProject(id: number, fields: ProjectFields) {
    const project = await requestApi<Project>(`/projects/${id}`, {
      method: 'PATCH',
      headers: {
        ...authHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(fields),
    });
    setProjects((current) => current.map((entry) => (entry.id === id ? project : entry)));
  }

  async function deleteProject(id: number) {
    await requestApi<void>(`/projects/${id}`, { method: 'DELETE', headers: authHeaders() });
    setProjects((current) => current.filter((entry) => entry.id !== id));
  }

  return { projects, loading, error, createProject, updateProject, deleteProject };
};
