import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { MapPin } from "lucide-react";

import { DestinationsGrid } from "@/components/destinations-grid";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import type { IDestination } from "@/lib/types/destinations";

export const metadata: Metadata = {
  title: "Explore Destinations | Wanderlast",
  description:
    "Browse our curated collection of travel destinations and find your next adventure.",
};

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || `${process.env.NEXT_BACKEND_URL}`
).replace(/\/$/, "");

async function Destinations() {
  try {
    const res = await fetch(`${API_URL}/destinations`);

    if (!res.ok) {
      throw new Error(`Failed to load destinations (${res.status})`);
    }

    const data: unknown = await res.json();
    const destinations = Array.isArray(data) ? (data as IDestination[]) : [];

    // eslint-disable-next-line react-hooks/error-boundaries
    return <DestinationsGrid destinations={destinations} />;
  } catch {
    return <DestinationsError />;
  }
}

function DestinationsError() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-12">
      <Empty className="border border-dashed border-zinc-200 p-12 sm:p-16">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <MapPin />
          </EmptyMedia>
          <EmptyTitle>We couldn&apos;t load the destinations</EmptyTitle>
          <EmptyDescription>
            The travel service is not responding right now. Please try again in
            a moment.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Link
            href="/destinations"
            className="mt-1 inline-flex h-8 items-center justify-center rounded-sm bg-[#1BA7C4] px-3 text-sm font-medium text-white transition-colors hover:bg-[#1795ae]"
          >
            Try again
          </Link>
        </EmptyContent>
      </Empty>
    </section>
  );
}

function DestinationsSkeleton() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-12">
      <div className="flex flex-col gap-3 lg:flex-row">
        <div className="h-10 flex-1 animate-pulse rounded-sm bg-zinc-100" />
        <div className="h-10 w-full animate-pulse rounded-sm bg-zinc-100 lg:w-44" />
        <div className="h-10 w-full animate-pulse rounded-sm bg-zinc-100 lg:w-48" />
      </div>

      <div className="mt-4 h-4 w-52 animate-pulse rounded bg-zinc-100" />

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-sm border border-zinc-200"
          >
            <div className="h-48 animate-pulse bg-zinc-100" />
            <div className="space-y-3 p-4">
              <div className="h-3 w-24 animate-pulse rounded bg-zinc-100" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-zinc-100" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-zinc-100" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function AllDestinationsPage() {
  return (
    <main className="flex flex-1 flex-col bg-white">
      <section className="bg-[#E9F8FB]">
        <div className="mx-auto w-full max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#1BA7C4] uppercase">
            Curated escapes
          </p>
          <h1 className="mt-3 text-3xl font-light tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
            Explore All Destinations
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            Find your perfect travel experience from our curated collection of
            hand-picked destinations around the world.
          </p>
        </div>
      </section>

      <Suspense fallback={<DestinationsSkeleton />}>
        <Destinations />
      </Suspense>
    </main>
  );
}
