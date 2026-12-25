import Link from "next/link";
import type { Resource } from "@/lib/types";
import Availability from "./Availability";

export default function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-line p-5">
      <h2 className="text-lg font-semibold">
        <Link href={`/resources/${resource.id}`} className="hover:text-brand">{resource.name}</Link>
      </h2>
      <p className="mt-1 mb-4 text-muted">{resource.location}, {resource.capacity} seats</p>
      <p className="mt-auto"><Availability available={resource.available} /></p>
    </article>
  );
}
