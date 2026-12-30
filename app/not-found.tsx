import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <p className="font-medium text-muted">404</p>
      <h1 className="page-title mt-1">We could not find that page</h1>
      <p className="mt-3 mb-6">The room may have been removed, or the link may be wrong.</p>
      <Link href="/resources" className="btn">Find a room</Link>
    </div>
  );
}
