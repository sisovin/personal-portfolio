import { useCallback, useState } from 'react';
import type { ContactMessage } from '@personal-portfolio/shared';
import { authHeaders, requestApi } from '../lib/api';

type ContactFields = Pick<ContactMessage, 'name' | 'email' | 'message'>;

export function useContactMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const sendMessage = useCallback(async (fields: ContactFields) => {
    setLoading(true);
    setError(null);
    try {
      await requestApi<ContactMessage>('/contact-messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(fields),
      });
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await requestApi<ContactMessage[]>('/contact-messages', {
        headers: authHeaders(),
      });
      setMessages(data);
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const markAsRead = useCallback(async (id: number, read: boolean) => {
    const updated = await requestApi<ContactMessage>(`/contact-messages/${id}`, {
      method: 'PATCH',
      headers: {
        ...authHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ read }),
    });
    setMessages((current) => current.map((entry) => (entry.id === id ? updated : entry)));
  }, []);

  const deleteMessage = useCallback(async (id: number) => {
    await requestApi<void>(`/contact-messages/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    setMessages((current) => current.filter((entry) => entry.id !== id));
  }, []);

  return { messages, loading, error, sendMessage, loadMessages, markAsRead, deleteMessage };
}
