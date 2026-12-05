const DEFAULT_CAPACITOR_API_BASE =
  'https://ais-pre-hljruvpypche5pu3nwzc4k-557500023577.asia-northeast1.run.app';

export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const configuredBase = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();

  if (configuredBase) {
    return `${configuredBase.replace(/\/+$/, '')}${normalizedPath}`;
  }

  if (typeof window !== 'undefined') {
    const cap = (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
    const isCapacitorNative =
      Boolean(cap?.isNativePlatform?.()) ||
      window.location.protocol === 'capacitor:' ||
      window.location.protocol === 'file:';

    if (isCapacitorNative) {
      return `${DEFAULT_CAPACITOR_API_BASE}${normalizedPath}`;
    }
  }

  return normalizedPath;
}
