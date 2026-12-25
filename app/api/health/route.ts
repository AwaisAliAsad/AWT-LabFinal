import { NextResponse } from "next/server";
import { apiFetch } from "@/lib/api";
import { requestLogger } from "@/lib/logger";

export const dynamic = "force-dynamic";

export async function GET() {
  const { log, correlationId } = await requestLogger();
  log.info("health check started");

  let api: "up" | "down" = "up";
  try {
    await apiFetch("/resources?limit=1", { cache: "no-store", correlationId, signal: AbortSignal.timeout(5000) });
  } catch (error) {
    api = "down";
    log.error({ reason: (error as Error).message }, "booking API is down");
  }

  const status = api === "up" ? 200 : 503;
  log.info({ status, api }, "health check completed");
  return NextResponse.json(
    {
      status: api === "up" ? "healthy" : "unhealthy",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      dependencies: { api },
    },
    { status, headers: { "cache-control": "no-store" } },
  );
}
