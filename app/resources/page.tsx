import type { Metadata } from "next";
import Link from "next/link";
import ResourceCard from "@/components/ResourceCard";
import { apiFetch, type ResourcePage } from "@/lib/api";

export const metadata: Metadata = { title: "Rooms" };

// SSR: the result depends on the search and page in the URL.
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ q?: string | string[]; page?: string | string[] }> };

const first = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value) ?? "";

export default async function ResourcesPage({ searchParams }: Props) {
  const params = await searchParams;
  const q = first(params.q).trim();
  const page = Math.max(1, parseInt(first(params.page), 10) || 1);
  const link = (target: number) => `/resources?${new URLSearchParams({ ...(q && { q }), page: String(target) })}`;

  const { data, meta } = await apiFetch<ResourcePage>(
    `/resources?${new URLSearchParams({ page: String(page), limit: "6", q })}`,
    { cache: "no-store" },
  );

  return (
    <div className="page">
      <h1 className="page-title">Study rooms</h1>
      <p className="mt-3 text-lg text-muted">Each plan shows the real number of seats. Choose a room to see its details.</p>
      <form action="/resources" role="search" className="mt-8 flex max-w-xl items-end gap-3">
        <label className="flex-1 font-medium">
          Room or building
          <input key={q} type="search" name="q" defaultValue={q} className="field font-normal" />
        </label>
        <button className="btn">Search</button>
      </form>

      {data.length === 0 ? (
        <p className="mt-8">
          {q ? <>No rooms match “{q}”. </> : <>There are no rooms on this page. </>}
          <Link href="/resources" className="text-brand underline">Show all rooms</Link>
        </p>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((room) => <li key={room.id}><ResourceCard resource={room} /></li>)}
        </ul>
      )}

      {data.length > 0 && meta.totalPages > 1 && (
        <nav aria-label="Pages" className="mt-10 flex items-center gap-4">
          {page > 1 && <Link href={link(page - 1)} className="btn-outline">Previous</Link>}
          <span>Page {meta.page} of {meta.totalPages}</span>
          {page < meta.totalPages && <Link href={link(page + 1)} className="btn-outline">Next</Link>}
        </nav>
      )}
    </div>
  );
}
