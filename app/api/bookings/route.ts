import { forward } from "@/lib/route";

export const GET = () => forward("student", "/bookings/mine");

export const POST = async (req: Request) =>
  forward("student", "/bookings", { method: "POST", body: await req.text() });
