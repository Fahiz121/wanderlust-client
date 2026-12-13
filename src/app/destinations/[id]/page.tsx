export const instant = false;

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock3, MapPin, Tag } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { DeleteDestinationDialog } from "@/components/delete-destination-dialog";

import { EditDestinationDialog } from "@/components/edit-destination-dialog";
import { resolveDestinationImage } from "@/lib/destination-image";
import type { IDestination } from "@/lib/types/destinations";
import BookingCard from "@/components/booking/BookingCard";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { getTokenFromServer } from "@/lib/getTokenFromServer";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || `${process.env.NEXT_BACKEND_URL}`
).replace(/\/$/, "");

export async function getAuthToken() {

}

const DestinationDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

    const token = await getTokenFromServer();

  const res = await fetch(`${API_URL}/destination/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const error = await res.text();

    throw new Error(`Failed to load destination: ${res.status} - ${error}`);
  }

  const destination: IDestination = await res.json();

  const image = resolveDestinationImage(destination.imageUrl, destination._id);

  return (
    <main className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <section className="mx-auto w-full max-w-7xl px-6 pt-8 sm:px-8">
        <Link
          href="/destinations"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-[#1BA7C4]"
        >
          <ArrowLeft className="size-4" />
          Back to Destinations
        </Link>
      </section>

      {/* Hero Image */}
      <section className="mx-auto w-full max-w-7xl px-6 pt-6 sm:px-8">
        <div className="relative h-[300px] overflow-hidden rounded-sm bg-zinc-100 sm:h-[400px] lg:h-[500px]">
          <Image
            src={image}
            alt={destination.destinationName}
            fill
            priority
            unoptimized
            sizes="(max-width: 768px) 100vw, 1280px"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          <div className="absolute top-4 right-4 z-10 flex items-center gap-2 sm:top-6 sm:right-6">
            <EditDestinationDialog destination={destination} />
            <DeleteDestinationDialog id={destination._id} />
          </div>

          <div className="absolute right-5 bottom-6 left-5 sm:right-10 sm:bottom-10 sm:left-10">
            <Badge className="mb-4 rounded-sm bg-[#1BA7C4] px-3 py-1 text-white hover:bg-[#1BA7C4]">
              {destination.category}
            </Badge>

            <h1 className="max-w-3xl text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-6xl">
              {destination.destinationName}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-sm text-white/90 sm:text-base">
              <MapPin className="size-4" />
              {destination.country}
            </p>
          </div>
        </div>
      </section>

      {/* Destination Content */}
      <section className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-10 sm:px-8 lg:grid-cols-[1fr_350px] lg:gap-16 lg:py-16">
        {/* Left Content */}
        <div>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#1BA7C4] uppercase">
              Destination Overview
            </p>

            <h2 className="mt-3 text-2xl font-light tracking-tight text-zinc-900 sm:text-3xl">
              Discover {destination.destinationName}
            </h2>

            <p className="mt-5 text-sm leading-8 text-zinc-600 sm:text-base">
              {destination.description}
            </p>
          </div>

          {/* Trip Information */}
          <div className="mt-10 border-t border-zinc-200 pt-8">
            <h3 className="text-xl font-medium text-zinc-900">
              Trip Information
            </h3>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="flex items-center gap-4 rounded-sm border border-zinc-200 p-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-[#E9F8FB] text-[#1BA7C4]">
                  <Clock3 className="size-5" />
                </div>

                <div>
                  <p className="text-xs text-zinc-500">Duration</p>
                  <p className="mt-1 text-sm font-medium text-zinc-900">
                    {destination.duration}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-sm border border-zinc-200 p-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-[#E9F8FB] text-[#1BA7C4]">
                  <CalendarDays className="size-5" />
                </div>

                <div>
                  <p className="text-xs text-zinc-500">Departure Date</p>
                  <p className="mt-1 text-sm font-medium text-zinc-900">
                    {destination.departureDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-sm border border-zinc-200 p-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-[#E9F8FB] text-[#1BA7C4]">
                  <MapPin className="size-5" />
                </div>

                <div>
                  <p className="text-xs text-zinc-500">Country</p>
                  <p className="mt-1 text-sm font-medium text-zinc-900">
                    {destination.country}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-sm border border-zinc-200 p-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-[#E9F8FB] text-[#1BA7C4]">
                  <Tag className="size-5" />
                </div>

                <div>
                  <p className="text-xs text-zinc-500">Category</p>
                  <p className="mt-1 text-sm font-medium capitalize text-zinc-900">
                    {destination.category}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Booking Card */}
        <BookingCard destination={destination} />
      </section>
    </main>
  );
};

export default DestinationDetailsPage;
