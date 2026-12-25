import { forward } from "@/lib/route";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return forward("staff", `/bookings/${encodeURIComponent(id)}/status`, { method: "PATCH", body: await req.text() });
}
