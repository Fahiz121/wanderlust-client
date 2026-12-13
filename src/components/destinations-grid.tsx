"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Search,
  Star,
} from "lucide-react";

import { DestinationImage } from "@/components/destination-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { hashString } from "@/lib/destination-image";
import type { IDestination } from "@/lib/types/destinations";

const sortOptions = [
  { label: "Recommended", value: "recommended" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Name: A to Z", value: "name-asc" },
];

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

// The API does not expose a rating field, so derive a stable display value.
function rating(id: string) {
  return (4 + (hashString(id) % 10) / 10).toFixed(1);
}

export function DestinationsGrid({
  destinations,
}: {
  destinations: IDestination[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("recommended");

  const categoryItems = useMemo(
    () => [
      { label: "All categories", value: "all" },
      ...Array.from(new Set(destinations.map((item) => item.category)))
        .sort()
        .map((item) => ({ label: capitalize(item), value: item })),
    ],
    [destinations],
  );

  const filteredDestinations = useMemo(() => {
    const search = query.trim().toLowerCase();

    const matches = destinations.filter((destination) => {
      const matchesCategory =
        category === "all" || destination.category === category;
      const matchesQuery =
        !search ||
        destination.destinationName.toLowerCase().includes(search) ||
        destination.country.toLowerCase().includes(search) ||
        destination.category.toLowerCase().includes(search);

      return matchesCategory && matchesQuery;
    });

    switch (sort) {
      case "price-asc":
        return [...matches].sort((a, b) => Number(a.price) - Number(b.price));
      case "price-desc":
        return [...matches].sort((a, b) => Number(b.price) - Number(a.price));
      case "name-asc":
        return [...matches].sort((a, b) =>
          a.destinationName.localeCompare(b.destinationName),
        );
      default:
        return matches;
    }
  }, [destinations, query, category, sort]);

  const hasFilters = query.trim() !== "" || category !== "all";

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setSort("recommended");
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-12">
      {destinations.length === 0 ? (
        <Empty className="border border-dashed border-zinc-200 p-12 sm:p-16">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <MapPin />
            </EmptyMedia>
            <EmptyTitle>No destinations yet</EmptyTitle>
            <EmptyDescription>
              Our collection is still being prepared. Check back soon or add the
              first travel package.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              render={<Link href="/add-destination" />}
              size="sm"
              className="bg-[#1BA7C4] text-white hover:bg-[#1795ae]"
            >
              Add a destination
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400" />
              <Input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search destinations or countries..."
                aria-label="Search destinations"
                className="h-10 rounded-sm border-zinc-200 bg-white pl-9"
              />
            </div>

            <Select
              items={categoryItems}
              value={category}
              onValueChange={(value) => setCategory(value ?? "all")}
            >
              <SelectTrigger
                aria-label="Filter by category"
                className="h-10 w-full rounded-sm border-zinc-200 bg-white data-[size=default]:h-10 lg:w-44"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categoryItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              items={sortOptions}
              value={sort}
              onValueChange={(value) => setSort(value ?? "recommended")}
            >
              <SelectTrigger
                aria-label="Sort destinations"
                className="h-10 w-full rounded-sm border-zinc-200 bg-white data-[size=default]:h-10 lg:w-48"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="text-sm text-zinc-500">
              Showing {filteredDestinations.length} of {destinations.length}{" "}
              destinations
            </p>
            {hasFilters && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-zinc-500 hover:text-zinc-900"
              >
                Clear filters
              </Button>
            )}
          </div>

          {filteredDestinations.length === 0 ? (
            <Empty className="mt-6 border border-dashed border-zinc-200 p-12 sm:p-16">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Search />
                </EmptyMedia>
                <EmptyTitle>No destinations found</EmptyTitle>
                <EmptyDescription>
                  Try a different search term or category to see more trips.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={clearFilters}
                >
                  Clear filters
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDestinations.map((destination) => (
                <article
                  key={destination._id}
                  className="group flex flex-col overflow-hidden rounded-sm border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-zinc-100">
                    <DestinationImage
                      src={destination.imageUrl}
                      alt={destination.destinationName}
                      seed={destination._id}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <Badge
                      variant="secondary"
                      className="absolute top-3 left-3 bg-white/90 text-zinc-700 backdrop-blur"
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

                    <div className="mt-1.5 flex items-start justify-between gap-3">
                      <h2 className="line-clamp-1 min-w-0 text-base font-medium text-zinc-900">
                        {destination.destinationName}
                      </h2>
                      <p className="shrink-0 text-sm font-semibold text-zinc-900">
                        ${destination.price}
                        <span className="text-[11px] font-normal text-zinc-500">
                          /person
                        </span>
                      </p>
                    </div>

                    <p className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
                      <CalendarDays className="size-3.5 shrink-0" />
                      <span className="truncate">{destination.duration}</span>
                    </p>

                    <div className="mt-auto pt-4">
                      <div className="border-t border-zinc-100 pt-3">
                        <Link
                          href={`/destinations/${destination._id}`}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.08em] text-[#1BA7C4] uppercase transition-colors hover:text-[#158aa2]"
                        >
                          Book Now
                          <ArrowUpRight className="size-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
