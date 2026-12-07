import type { NextApiRequest, NextApiResponse } from 'next';

function getCatalogApiBaseUrl(): string | null {
  const configuredBaseUrl =
    process.env.PORTFOLIO_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? null;

  if (!configuredBaseUrl) {
    return null;
  }

  return configuredBaseUrl.replace(/\/+$/, '').replace(/\/api$/, '');
}

export default async function catalog(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const { collection } = req.query;
  if (collection !== 'projects' && collection !== 'blog') {
    return res.status(404).json({ error: 'Collection not found.' });
  }

  const apiUrl = getCatalogApiBaseUrl();
  if (!apiUrl) {
    return res.status(503).json({ error: 'Portfolio API is not configured.' });
  }

  try {
    const upstream = await fetch(new URL(collection, `${apiUrl.replace(/\/+$/, '')}/`), {
      redirect: 'error',
      signal: AbortSignal.timeout(5000),
    });
    if (!upstream.ok) {
      return res.status(502).json({ error: 'Portfolio API could not load this collection.' });
    }
    const body: unknown = await upstream.json();
    const records = body && typeof body === 'object' && 'data' in body ? body.data : body;
    if (!Array.isArray(records)) {
      return res.status(502).json({ error: 'Portfolio API returned an invalid collection.' });
    }
    return res.status(200).json(records);
  } catch {
    return res.status(502).json({ error: 'Portfolio API is unavailable.' });
  }
}
