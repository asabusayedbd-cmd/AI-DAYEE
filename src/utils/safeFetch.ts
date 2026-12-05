export interface SafeFetchOptions extends RequestInit {
  timeoutMs?: number;
}

export async function safeFetchJson(url: string, options?: SafeFetchOptions): Promise<any> {
  const { timeoutMs, signal: externalSignal, ...fetchOptions } = options || {};
  const timeoutController = timeoutMs ? new AbortController() : null;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  if (timeoutController && timeoutMs) {
    timeoutId = setTimeout(() => timeoutController.abort(), timeoutMs);
  }

  let combinedSignal: AbortSignal | undefined = externalSignal ?? timeoutController?.signal;
  if (externalSignal && timeoutController) {
    if (externalSignal.aborted) {
      timeoutController.abort();
    } else {
      externalSignal.addEventListener('abort', () => timeoutController.abort(), { once: true });
    }
    combinedSignal = timeoutController.signal;
  }

  try {
    const res = await fetch(url, {
      ...fetchOptions,
      signal: combinedSignal,
    });
    const text = await res.text();
    const trimmed = text.trim();

    if (
      trimmed.startsWith('<') ||
      trimmed.startsWith('<!DOCTYPE') ||
      trimmed.startsWith('<!doctype')
    ) {
      throw new Error(
        `Server returned HTML instead of JSON (${res.status} ${res.statusText}). Please check server configuration.`
      );
    }

    let parsed: any;
    try {
      parsed = trimmed ? JSON.parse(trimmed) : {};
    } catch {
      throw new Error(`Invalid JSON response from server: ${text.slice(0, 100)}`);
    }

    if (!res.ok) {
      const errDetail = parsed?.error || parsed?.message || `Server returned ${res.status}`;
      throw new Error(errDetail);
    }

    return parsed;
  } finally {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  }
}
