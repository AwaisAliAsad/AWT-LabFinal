import Link from "next/link";
import type { Resource } from "@/lib/types";
import Availability from "./Availability";
import RoomPlan from "./RoomPlan";

export default function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-colors hover:border-brand">
      <div className={`border-b border-line bg-paper px-8 py-6 ${resource.available ? "text-brand" : "text-slate-400"}`}>
        <RoomPlan seats={resource.capacity} className="mx-auto h-32" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-lg font-bold">
          {/* The link covers the whole card. */}
          <Link href={`/resources/${resource.id}`} className="after:absolute after:inset-0 group-hover:text-brand">{resource.name}</Link>
        </h2>
        <p className="mt-1 mb-4 text-muted">{resource.location}</p>
        <p className="mt-auto flex items-center justify-between gap-2">
          <span className="font-semibold">{resource.capacity} seats</span>
          <Availability available={resource.available} />
        </p>
      </div>
    </article>
  );
}
