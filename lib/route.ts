import "server-only";
import { NextResponse } from "next/server";
import { ApiError, apiFetch } from "./api";
import { getAuth } from "./auth";
import { requestLogger } from "./logger";
import type { Role } from "./types";

/** Checks the user's role on the server, then forwards the call to the booking API. */
export async function forward(role: Role, path: string, init: { method?: string; body?: string } = {}) {
  const { log, correlationId } = await requestLogger();
  const method = init.method ?? "GET";
  const fail = (status: number, message: string) => {
    log.warn({ method, path, status }, message);
    return NextResponse.json({ message }, { status });
  };

  log.info({ method, path }, "request received");
  const auth = await getAuth();
  if (!auth) return fail(401, "Please log in first.");
  if (auth.role !== role) return fail(403, `Only ${role} users can do this.`);

  try {
    const body = await apiFetch(path, { ...init, token: auth.accessToken, correlationId, cache: "no-store" });
    const status = method === "POST" ? 201 : 200;
    log.info({ method, path, status, user: auth.name }, "request completed");
    return NextResponse.json(body, { status });
  } catch (error) {
    if (error instanceof ApiError) return fail(error.status, error.message);
    log.error({ err: error }, "unexpected error");
    return NextResponse.json({ message: "Something went wrong." }, { status: 500 });
  }
}
