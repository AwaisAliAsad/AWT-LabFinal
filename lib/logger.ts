import "server-only";
import pino from "pino";
import { headers } from "next/headers";

const logger = pino({ level: process.env.LOG_LEVEL ?? "info", base: { service: "campus-booking-web" } });

/** Logger for the current request: every line carries the ID set in middleware.ts. */
export async function requestLogger() {
  const correlationId = (await headers()).get("x-correlation-id") ?? "unknown";
  return { correlationId, log: logger.child({ correlationId }) };
}
