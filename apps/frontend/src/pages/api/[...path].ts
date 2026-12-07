import type { NextApiRequest, NextApiResponse } from 'next';
import { getBackendBaseUrl } from './_backend';

const METHODS_WITH_BODY = new Set(['POST', 'PUT', 'PATCH']);

export default async function proxy(req: NextApiRequest, res: NextApiResponse) {
  const apiUrl = getBackendBaseUrl();
  if (!apiUrl) {
    return res.status(503).json({ error: 'Portfolio API is not configured.' });
  }

  const pathSegments = req.query.path;
  const path = Array.isArray(pathSegments) ? pathSegments.join('/') : pathSegments;
  if (!path) {
    return res.status(404).json({ error: 'Not found.' });
  }

  const targetUrl = new URL(path, `${apiUrl.replace(/\/+$/, '')}/`);
  const queryEntries = Object.entries(req.query).filter(([key]) => key !== 'path');
  for (const [key, value] of queryEntries) {
    if (Array.isArray(value)) {
      for (const item of value) {
        targetUrl.searchParams.append(key, item);
      }
      continue;
    }
    if (typeof value === 'string') {
      targetUrl.searchParams.append(key, value);
    }
  }

  const method = req.method ?? 'GET';
  const headers = new Headers();

  const contentType = req.headers['content-type'];
  if (typeof contentType === 'string') {
    headers.set('content-type', contentType);
  }

  const authorization = req.headers.authorization;
  if (typeof authorization === 'string') {
    headers.set('authorization', authorization);
  }

  const body =
    METHODS_WITH_BODY.has(method) && req.body !== undefined
      ? JSON.stringify(req.body)
      : undefined;

  try {
    const upstream = await fetch(targetUrl, {
      method,
      headers,
      body,
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    });

    res.status(upstream.status);
    const payload = await upstream.text();
    if (payload.length === 0) {
      return res.end();
    }

    const responseType = upstream.headers.get('content-type') ?? '';
    if (responseType.includes('application/json')) {
      return res.json(JSON.parse(payload));
    }
    return res.send(payload);
  } catch {
    return res.status(502).json({ error: 'Portfolio API is unavailable.' });
  }
}
