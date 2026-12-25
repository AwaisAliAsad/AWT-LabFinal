import { forward } from "@/lib/route";

// forward() checks the staff role again here; middleware.ts does not cover /api.
export const GET = () => forward("staff", "/bookings");
