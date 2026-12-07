export async function requestApi<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, options);

  if (!response.ok) {
    throw new Error(`Request failed (HTTP ${response.status}).`);
  }

  if (response.status === 204) return undefined as T;

  const body: unknown = await response.json();
  if (body && typeof body === 'object' && 'status' in body && body.status === 'success' && 'data' in body) {
    return body.data as T;
  }
  return body as T;
}

export function jsonBody(body: unknown): RequestInit {
  return {
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

export function getAccessToken(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }
  return localStorage.getItem('accessToken');
}

export function authHeaders(): HeadersInit {
  const token = getAccessToken();
  if (!token) {
    return {};
  }
  return {
    Authorization: `Bearer ${token}`,
  };
}
