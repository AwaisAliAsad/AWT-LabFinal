import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

const HEADER = "x-correlation-id";

export async function middleware(req: NextRequest) {
  // Only accept simple IDs, so a caller cannot put arbitrary text in the logs.
  const incoming = req.headers.get(HEADER);
  const id = incoming && /^[\w.-]{1,100}$/.test(incoming) ? incoming : crypto.randomUUID();
  const respond = (res: NextResponse) => {
    res.headers.set(HEADER, id);
    return res;
  };

  const { pathname, search } = req.nextUrl;
  const isStaffPage = /^\/staff(\/|$)/.test(pathname);
  if (isStaffPage || /^\/dashboard(\/|$)/.test(pathname)) {
    const token = await getToken({ req });
    if (!token) {
      const login = new URL("/login", req.url);
      login.searchParams.set("callbackUrl", pathname + search);
      return respond(NextResponse.redirect(login));
    }
    if (isStaffPage && token.role !== "staff") {
      return respond(NextResponse.redirect(new URL("/dashboard", req.url)));
    }
  }

  const headers = new Headers(req.headers);
  headers.set(HEADER, id);
  return respond(NextResponse.next({ request: { headers } }));
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"] };
