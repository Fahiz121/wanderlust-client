import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Compass, TriangleAlert } from "lucide-react";

import MyBookingCard from "@/components/MyBookingCard";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { auth } from "@/lib/auth";
import type { IBooking } from "@/lib/types/bookings";
import { getTokenFromServer } from "@/lib/getTokenFromServer";

export const metadata: Metadata = {
  title: "My Bookings | Wanderlast",
  description: "Manage and view your upcoming travel plans with Wanderlast.",
};

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || `${process.env.NEXT_BACKEND_URL}`
).replace(/\/$/, "");

async function getBookings(email: string): Promise<IBooking[]> {
  const token = await getTokenFromServer();
  const res = await fetch(
    `${API_URL}/my-bookings/${encodeURIComponent(email)}`,
    {
      headers: {
        authorization: `Bearer ${token}`,
      },
    },
  );

  if (!res.ok) {
    throw new Error(`Failed to load bookings (${res.status})`);
  }

  const payload: unknown = await res.json();

  if (Array.isArray(payload)) {
    return payload as IBooking[];
  }

  const nestedBookings = (payload as { bookings?: unknown } | null)?.bookings;

  return Array.isArray(nestedBookings) ? (nestedBookings as IBooking[]) : [];
}

async function Bookings() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;

  if (!user?.email) {
    redirect("/login");
  }

  let bookings: IBooking[] = [];

  try {
    bookings = await getBookings(user.email);
  } catch {
    return <BookingsError />;
  }

  if (bookings.length === 0) {
    return <BookingsEmpty />;
  }

  return (
    <div className="space-y-5">
      {bookings.map((booking) => (
        <MyBookingCard key={booking._id} booking={booking} />
      ))}
    </div>
  );
}

function BookingsEmpty() {
  return (
    <Empty className="border border-dashed border-zinc-200 bg-white p-12 sm:p-16">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Compass />
        </EmptyMedia>
        <EmptyTitle>No bookings yet</EmptyTitle>
        <EmptyDescription>
          When you book a trip, it will show up here with all the details you
          need for your journey.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button
          render={<Link href="/destinations" />}
          size="sm"
          className="mt-1 bg-[#1BA7C4] text-white hover:bg-[#1795ae]"
        >
          Explore destinations
        </Button>
      </EmptyContent>
    </Empty>
  );
}

function BookingsError() {
  return (
    <Empty className="border border-dashed border-zinc-200 bg-white p-12 sm:p-16">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <TriangleAlert />
        </EmptyMedia>
        <EmptyTitle>We couldn&apos;t load your bookings</EmptyTitle>
        <EmptyDescription>
          The travel service is not responding right now. Please try again in a
          moment.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button
          render={<Link href="/my-bookings" />}
          size="sm"
          className="mt-1 bg-[#1BA7C4] text-white hover:bg-[#1795ae]"
        >
          Try again
        </Button>
      </EmptyContent>
    </Empty>
  );
}

function BookingsSkeleton() {
  return (
    <div className="space-y-5" aria-hidden>
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col gap-5 rounded-sm border border-zinc-200 bg-white p-4 shadow-sm sm:flex-row sm:p-5"
        >
          <Skeleton className="h-44 w-full shrink-0 rounded-sm sm:h-[138px] sm:w-[215px]" />

          <div className="flex flex-1 flex-col justify-between gap-5 sm:flex-row">
            <div className="flex-1 space-y-3">
              <Skeleton className="h-5 w-24 rounded-full" />
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-3.5 w-44" />
              <Skeleton className="h-3.5 w-32" />
              <Skeleton className="h-7 w-24" />
            </div>

            <div className="flex shrink-0 gap-2 sm:self-end">
              <Skeleton className="h-8 w-24 rounded-sm" />
              <Skeleton className="h-8 w-20 rounded-sm" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function MyBookingsPage() {
  return (
    <main className="flex-1 bg-[#f7f7f8] pb-16">
      <div className="mx-auto w-full max-w-7xl px-6 pt-10 sm:px-8 sm:pt-12">
        <header>
          <h1 className="text-4xl font-light tracking-tight text-zinc-900 sm:text-5xl">
            My Bookings
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Manage and view your upcoming travel plans
          </p>
        </header>

        <section className="mt-8">
          <Suspense fallback={<BookingsSkeleton />}>
            <Bookings />
          </Suspense>
        </section>
      </div>
    </main>
  );
}
