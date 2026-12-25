import "server-only";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { cookies, headers } from "next/headers";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";
import { ApiError, apiFetch } from "./api";
import { requestLogger } from "./logger";
import type { Role } from "./types";

type LoginResponse = { accessToken: string; user: { id: string; username: string; role: Role } };

export const authOptions: NextAuthOptions = {
  // Same lifetime as the API's access token, so both expire together.
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  pages: { signIn: "/login" },
  providers: [
    CredentialsProvider({
      name: "Campus account",
      credentials: { username: { label: "Username" }, password: { label: "Password", type: "password" } },
      async authorize(credentials) {
        const { log, correlationId } = await requestLogger();
        try {
          const { accessToken, user } = await apiFetch<LoginResponse>("/auth/login", {
            method: "POST",
            body: JSON.stringify({ username: credentials?.username, password: credentials?.password }),
            cache: "no-store",
            correlationId,
          });
          log.info({ username: user.username, role: user.role }, "login succeeded");
          return { id: user.id, name: user.username, role: user.role, accessToken };
        } catch (error) {
          const status = error instanceof ApiError ? error.status : 500;
          log.warn({ status }, "login failed");
          if (status === 401) return null;
          throw new Error("ServiceUnavailable");
        }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.accessToken = user.accessToken;
      }
      return token;
    },
    // The access token stays in the encrypted cookie; the browser only sees the role.
    session({ session, token }) {
      session.user.role = token.role;
      return session;
    },
  },
};

/** Reads the login token on the server, in Route Handlers and Server Components. */
export async function getAuth() {
  const req = { headers: await headers(), cookies: await cookies() } as unknown as NextRequest;
  return getToken({ req });
}
