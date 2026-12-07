import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Button from '../../../components/ui/Button';
import { useContactMessages } from '../../../hooks/useContactMessages';
import { useUserProfile } from '../../../hooks/useUserProfile';

export default function MessagesAdminPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useUserProfile();
  const { messages, loading, error, loadMessages, markAsRead, deleteMessage } = useContactMessages();

  useEffect(() => {
    if (!authLoading && !user) {
      void router.replace('/dashboard/login');
      return;
    }

    if (user) {
      void loadMessages();
    }
  }, [authLoading, loadMessages, router, user]);

  if (authLoading || !user) return <p>Loading...</p>;

  return (
    <div>
      <header className="flex items-center justify-between bg-slate-900 p-4 text-white">
        <h1>Contact Inbox</h1>
        <Button onClick={() => router.push('/dashboard')}>Back to Dashboard</Button>
      </header>
      <main className="p-4">
        <Button onClick={() => void loadMessages()}>Refresh</Button>
        {loading && <p role="status">Loading messages…</p>}
        {error && <p role="status">Messages are temporarily unavailable.</p>}
        <div className="mt-4 space-y-3">
          {messages.map((message) => (
            <article key={message.id} className="rounded-lg border border-slate-200 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">{message.name}</h2>
                  <p className="text-sm text-slate-500">{message.email}</p>
                  <p className="text-sm text-slate-500">
                    {new Date(message.createdAt).toLocaleString()}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    message.read ? 'bg-slate-100 text-slate-700' : 'bg-emerald-100 text-emerald-700'
                  }`}
                >
                  {message.read ? 'Read' : 'Unread'}
                </span>
              </div>
              <p className="mt-3 whitespace-pre-wrap">{message.message}</p>
              <div className="mt-4 flex gap-2">
                <Button onClick={() => void markAsRead(message.id, !message.read)}>
                  Mark as {message.read ? 'Unread' : 'Read'}
                </Button>
                <Button variant="danger" onClick={() => void deleteMessage(message.id)}>
                  Delete
                </Button>
              </div>
            </article>
          ))}
          {!loading && messages.length === 0 && <p>No contact messages yet.</p>}
        </div>
      </main>
    </div>
  );
}
