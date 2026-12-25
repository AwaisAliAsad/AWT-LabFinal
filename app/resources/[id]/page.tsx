import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import Availability from "@/components/Availability";
import { ApiError, apiFetch, type ResourcePage } from "@/lib/api";
import type { Resource } from "@/lib/types";

// ISR: room details rarely change, so a page is reused for 60 seconds and then rebuilt.
export const revalidate = 60;

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  try {
    const { data } = await apiFetch<ResourcePage>("/resources?limit=50");
    return data.map(({ id }) => ({ id }));
  } catch {
    return []; // API down during the build: pages are generated on first visit instead.
  }
}

const getRoom = cache(async (id: string) => {
  try {
    return (await apiFetch<{ data: Resource }>(`/resources/${encodeURIComponent(id)}`, { next: { revalidate: 60 } })).data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await getRoom((await params).id)).name };
}

export default async function ResourcePage({ params }: Props) {
  const room = await getRoom((await params).id);
  const details = [
    ["Location", room.location],
    ["Seats", room.capacity],
    ["Opening hours", `${room.opensAt} to ${room.closesAt}`],
  ];
  return (
    <>
      <Link href="/resources" className="text-brand underline">All rooms</Link>
      <h1 className="page-title mt-4 mb-3">{room.name}</h1>
      <Availability available={room.available} />
      <dl className="my-8 max-w-md divide-y divide-line border-y border-line">
        {details.map(([term, value]) => (
          <div key={term} className="flex justify-between py-3">
            <dt className="text-muted">{term}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      {room.available
        ? <Link href={`/dashboard?resourceId=${room.id}`} className="btn">Book this room</Link>
        : <p>This room cannot be booked right now.</p>}
    </>
  );
}
