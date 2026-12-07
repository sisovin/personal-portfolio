export function getBackendBaseUrl(): string | null {
  const configuredBaseUrl =
    process.env.PORTFOLIO_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? null;

  if (!configuredBaseUrl) {
    return null;
  }

  return configuredBaseUrl.replace(/\/+$/, '').replace(/\/api$/, '');
}
