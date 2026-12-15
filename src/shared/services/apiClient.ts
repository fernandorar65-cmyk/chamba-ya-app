import type { ZodType } from 'zod';

import { apiBaseUrl } from '@/config/api';
import { ApiError } from '@/shared/services/apiError';

type QueryValue = string | number | boolean | undefined;

type ApiRequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  query?: Record<string, QueryValue>;
  signal?: AbortSignal;
};

let accessToken: string | null = null;

export function setAccessToken(token: string | null): void {
  accessToken = token;
}

export async function apiRequest<T>(path: string, schema: ZodType<T>, options: ApiRequestOptions = {}): Promise<T> {
  const response = await fetch(buildUrl(path, options.query), {
    method: options.method ?? 'GET',
    headers: buildHeaders(options.body !== undefined),
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    signal: options.signal,
  }).catch(() => {
    throw new ApiError(0, 'Sin conexión. Revisa tu red e inténtalo de nuevo.');
  });

  const payload = await readPayload(response);

  if (!response.ok) {
    throw new ApiError(response.status, messageForStatus(response.status, readServerMessage(payload)));
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    throw new ApiError(response.status, 'La respuesta del servidor no tiene el formato esperado.');
  }

  return parsed.data;
}

function buildUrl(path: string, query: Record<string, QueryValue> | undefined): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${apiBaseUrl()}${normalizedPath}`);
  if (!query) return url.toString();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined) continue;
    url.searchParams.set(key, String(value));
  }
  return url.toString();
}

function buildHeaders(hasBody: boolean): Record<string, string> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (hasBody) headers['Content-Type'] = 'application/json';
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  return headers;
}

async function readPayload(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

function readServerMessage(payload: unknown): string | null {
  if (!isRecord(payload) || !('message' in payload)) return null;
  const message = payload.message;
  if (typeof message === 'string' && message.trim().length > 0) return message;
  if (Array.isArray(message)) {
    const lines = message.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
    return lines.length > 0 ? lines.join('. ') : null;
  }
  return null;
}

function messageForStatus(status: number, serverMessage: string | null): string {
  if (serverMessage) return serverMessage;
  if (status === 401) return 'Tu sesión expiró. Vuelve a ingresar.';
  if (status === 404) return 'No encontramos lo que buscabas.';
  if (status >= 500) return 'El servidor no respondió. Inténtalo de nuevo en un momento.';
  return 'No pudimos completar la solicitud.';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
