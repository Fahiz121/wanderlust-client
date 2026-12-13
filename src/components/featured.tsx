import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight, CalendarDays, MapPin, Star } from "lucide-react";

import { DestinationImage } from "@/components/destination-image";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { hashString } from "@/lib/destination-image";
import type { IDestination } from "@/lib/types/destinations";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || `${process.env.NEXT_BACKEND_URL}`
).replace(/\/$/, "");

function capitalize(value: string) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : "";
}

// The API does not expose a rating field, so derive a stable display value.
function rating(id: string) {
  return (4 + (hashString(id) % 10) / 10).toFixed(1);
}

function FeaturedIntro({
  count,
  loading = false,
}: {
  count?: number;
  loading?: boolean;
}) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#1BA7C4] uppercase">
          Handpicked escapes
        </p>
        <span
          aria-hidden="true"
          className="size-1 rounded-full bg-[#1BA7C4]/40"
        />
        {loading ? (
          <span
            aria-hidden="true"
            className="inline-block h-4 w-24 animate-pulse rounded-full bg-zinc-100"
          />
        ) : count ? (
          <Badge
            variant="secondary"
            className="h-5 rounded-full bg-[#E9F8FB] text-[11px] font-medium text-[#1BA7C4] hover:bg-[#E9F8FB]"
          >
            {count} {count === 1 ? "destination" : "destinations"}
          </Badge>
        ) : null}
      </div>
      <h2
        id="featured-heading"
        className="mt-3 text-3xl font-light tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl"
      >
        Featured Destinations
      </h2>
      <p className="mt-2 text-xs text-zinc-600 sm:text-sm">
        {loading ? (
          <span className="inline-block h-3 w-96 max-w-full animate-pulse rounded bg-zinc-100 align-middle" />
        ) : (
          "Explore our most-loved trips, curated for every kind of traveler"
        )}
      </p>
    </>
  );
}

function FeaturedCarousel({ destinations }: { destinations: IDestination[] }) {
  return (
    <Carousel
      aria-label="Featured destinations"
      opts={{ align: "start", loop: true }}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <FeaturedIntro count={destinations.length} />
        </div>

        <div className="flex shrink-0 gap-3 self-start sm:self-auto">
          <CarouselPrevious
            variant="outline"
            className="static inset-auto my-0 size-9 border-zinc-300 bg-white text-zinc-500 hover:border-zinc-400 hover:text-zinc-700 sm:size-10"
          />
          <CarouselNext
            variant="outline"
            className="static inset-auto my-0 size-9 border-zinc-300 bg-white text-zinc-500 hover:border-zinc-400 hover:text-zinc-700 sm:size-10"
          />
        </div>
      </div>

      <CarouselContent className="-ml-5 mt-8 sm:mt-10">
        {destinations.map((destination) => (
          <CarouselItem
            key={destination._id}
            className="pl-5 sm:basis-1/2 lg:basis-1/3"
          >
            <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
              <div className="relative h-56 w-full overflow-hidden bg-zinc-100 sm:h-60">
                <DestinationImage
                  src={destination.imageUrl}
                  alt={destination.destinationName}
                  seed={destination._id}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <Badge
                  variant="secondary"
                  className="absolute top-3 left-3 rounded-sm bg-white/90 text-zinc-700 backdrop-blur hover:bg-white/90"
                >
                  {capitalize(destination.category)}
                </Badge>

                <span className="absolute top-3 right-3 flex items-center gap-1 rounded-sm bg-white px-2 py-1 text-xs font-semibold text-zinc-900 shadow-sm">
                  {rating(destination._id)}
                  <Star className="size-3 fill-amber-400 text-amber-400" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <p className="flex items-center gap-1.5 text-xs text-zinc-500">
                  <MapPin className="size-3.5 shrink-0" />
                  <span className="truncate">{destination.country}</span>
                </p>

                <h3 className="mt-1.5 line-clamp-1 text-lg font-medium text-zinc-900">
                  {destination.destinationName}
                </h3>

                <p className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
                  <CalendarDays className="size-3.5 shrink-0" />
                  <span className="truncate">{destination.duration}</span>
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-zinc-100 pt-4">
                  <p className="text-sm font-semibold text-zinc-900">
                    ${destination.price}
                    <span className="text-[11px] font-normal text-zinc-500">
                      {" "}
                      /person
                    </span>
                  </p>

                  <Link
                    href={`/destinations/${destination._id}`}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.08em] text-[#1BA7C4] uppercase transition-colors hover:text-[#158aa2]"
                  >
                    View Details
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}

function FeaturedUnavailable() {
  return (
    <div className="max-w-2xl">
      <FeaturedIntro />
      <p className="mt-3 text-sm leading-relaxed text-zinc-600">
        Featured trips are unavailable right now.{" "}
        <Link
          href="/destinations"
          className="font-semibold text-[#1BA7C4] transition-colors hover:text-[#158aa2]"
        >
          Browse all destinations
        </Link>
        .
      </p>
    </div>
  );
}

function FeaturedSkeleton() {
  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <FeaturedIntro loading />
        </div>

        <div className="flex shrink-0 gap-3" aria-hidden="true">
          <div className="size-9 animate-pulse rounded-full bg-zinc-100 sm:size-10" />
          <div className="size-9 animate-pulse rounded-full bg-zinc-100 sm:size-10" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3"
      >
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="overflow-hidden rounded-sm border border-zinc-200 bg-white"
          >
            <div className="h-56 animate-pulse bg-zinc-100 sm:h-60" />
            <div className="space-y-3 p-4">
              <div className="h-3 w-24 animate-pulse rounded bg-zinc-100" />
              <div className="h-5 w-2/3 animate-pulse rounded bg-zinc-100" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-zinc-100" />
              <div className="h-8 w-full animate-pulse rounded bg-zinc-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

async function FeaturedDestinations() {
  const res = await fetch(`${API_URL}/featured-destinations`).catch(() => null);

  if (!res?.ok) return <FeaturedUnavailable />;

  const destinations = (await res.json().catch(() => null)) as
    | IDestination[]
    | null;

  if (!Array.isArray(destinations) || destinations.length === 0) {
    return <FeaturedUnavailable />;
  }

  return <FeaturedCarousel destinations={destinations} />;
}

export default function Featured() {
  return (
    <section
      aria-labelledby="featured-heading"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8">
        <Suspense fallback={<FeaturedSkeleton />}>
          <FeaturedDestinations />
        </Suspense>
      </div>
    </section>
  );
}
