import "server-only";
import type { PageMeta, Resource } from "./types";

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

type Options = Omit<RequestInit, "headers"> & {
  token?: string;
  correlationId?: string;
  next?: { revalidate?: number };
};

export async function apiFetch<T>(path: string, { token, correlationId, ...init }: Options = {}): Promise<T> {
  const base = process.env.API_BASE_URL;
  if (!base) throw new Error("API_BASE_URL is not set");

  const headers = new Headers();
  if (init.body) headers.set("content-type", "application/json");
  if (token) headers.set("authorization", `Bearer ${token}`);
  if (correlationId) headers.set("x-correlation-id", correlationId);

  let res: Response;
  try {
    res = await fetch(`${base}/api/v1${path}`, { signal: AbortSignal.timeout(8000), ...init, headers });
  } catch {
    throw new ApiError(502, "The booking service cannot be reached. Try again in a moment.");
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, body?.error?.message ?? "The booking service returned an error.");
  return body as T;
}

export type ResourcePage = { data: Resource[]; meta: PageMeta };
