"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { getSession, signIn } from "next-auth/react";

export default function LoginForm() {
  const callbackUrl = useSearchParams().get("callbackUrl");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    const result = await signIn("credentials", {
      username: form.get("username"),
      password: form.get("password"),
      redirect: false,
    });
    if (!result?.ok) {
      setError(result?.error === "CredentialsSignin"
        ? "Wrong username or password."
        : "Login is not available right now. Try again in a moment.");
      setBusy(false);
      return;
    }
    const home = (await getSession())?.user.role === "staff" ? "/staff" : "/dashboard";
    // Only follow links to this site, never to another one.
    const target = new URL(callbackUrl ?? home, window.location.origin);
    window.location.assign(target.origin === window.location.origin ? target.href : home);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block font-medium">
        Username
        <input name="username" required autoComplete="username" className="field font-normal" />
      </label>
      <label className="block font-medium">
        Password
        <input name="password" type="password" required autoComplete="current-password" className="field font-normal" />
      </label>
      {error && <p role="alert" className="alert">{error}</p>}
      <button disabled={busy} className="btn w-full">{busy ? "Logging in…" : "Log in"}</button>
    </form>
  );
}
