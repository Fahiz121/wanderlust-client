"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  CircleCheck,
  CircleX,
  Clock3,
  Eye,
  Loader2,
  Tag,
  Trash2,
} from "lucide-react";

import { DestinationImage } from "@/components/destination-image";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import type { IBooking } from "@/lib/types/bookings";
import { cn } from "@/lib/utils";

const API_URL = (
 "http://localhost:8000"
).replace(/\/$/, "");



const statusConfig = {
  confirmed: {
    label: "Confirmed",
    icon: CircleCheck,
    className: "bg-emerald-50 text-emerald-600",
  },
  pending: {
    label: "Pending",
    icon: Clock3,
    className: "bg-amber-50 text-amber-600",
  },
  cancelled: {
    label: "Cancelled",
    icon: CircleX,
    className: "bg-red-50 text-red-600",
  },
} as const;

type StatusKey = keyof typeof statusConfig;

function getStatusKey(status?: string): StatusKey {
  const value = status?.toLowerCase();

  if (value === "confirmed" || value === "cancelled") return value;

  return "pending";
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(value?: string) {
  if (!value) return "To be confirmed";

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
}

export default function MyBookingCard({ booking }: { booking: IBooking }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState("");
  const [cancelled, setCancelled] = useState(false);

  if (cancelled) return null;

  const statusKey = getStatusKey(booking.status);
  const status = statusConfig[statusKey];
  const StatusIcon = status.icon;
  const bookingRef = booking.bookingId ?? booking._id;
  const destinationHref = `/destinations/${
    booking.destinationId ?? booking._id
  }`;

  const handleOpenChange = (next: boolean) => {
    setOpen(next);

    if (next) {
      setCancelling(false);
      setCancelError("");
    }
  };

  // const handleCancelBooking = async () => {
  //   const res = await fetch(`http://localhost:8000/my-bookings/${booking._id}`, {
  //     method: "DELETE",
  //   });
  //   const data = await res.json();

  // }

  const handleCancel = async () => {
    setCancelling(true);
    setCancelError("");

    try {
      const res = await fetch(
        `${API_URL}/my-bookings/${booking._id}`,
        { method: "DELETE" },
      );

      if (!res.ok) {
        setCancelError(
          res.status === 404
            ? "This demo API does not support cancelling bookings yet."
            : "Couldn't cancel this booking. Please try again.",
        );
        setCancelling(false);
        return;
      }

      setOpen(false);
      setCancelled(true);
      router.refresh();
    } catch {
      setCancelError("Couldn't reach the travel service. Please try again.");
      setCancelling(false);
    }
  };

  return (
    <article className="flex flex-col gap-5 rounded-sm border border-zinc-200 bg-white p-4 shadow-sm sm:flex-row sm:p-5">
      <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-sm bg-zinc-100 sm:h-[138px] sm:w-[215px]">
        <DestinationImage
          src={booking.imageUrl ?? ""}
          alt={booking.destinationName}
          seed={booking._id}
          sizes="(max-width: 640px) 100vw, 215px"
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-5 sm:flex-row">
        <div className="min-w-0">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium",
              status.className,
            )}
          >
            <StatusIcon className="size-3.5" />
            {status.label}
          </span>

          <h2 className="mt-2 truncate text-xl font-normal tracking-tight text-zinc-900 sm:text-[22px]">
            {booking.destinationName}
          </h2>

          <dl className="mt-2 space-y-1 text-[13px] text-zinc-500">
            <div className="flex items-center gap-2">
              <CalendarDays className="size-3.5 shrink-0 text-zinc-400" />
              <dt className="sr-only">Departure date</dt>
              <dd>Departure: {formatDate(booking.departureDate)}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="size-3.5 shrink-0 text-zinc-400" />
              <dt className="sr-only">Booking ID</dt>
              <dd className="truncate">Booking ID: {bookingRef}</dd>
            </div>
          </dl>

          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#1BA7C4]">
            ${booking.price}
          </p>
        </div>

        <div className="flex shrink-0 items-end gap-2 sm:self-end">
          {statusKey !== "cancelled" && (
            <AlertDialog open={open} onOpenChange={handleOpenChange}>
              <AlertDialogTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-8 gap-1.5 rounded-sm border-red-200 px-4 text-xs font-medium text-red-500 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="size-3.5" />
                    Cancel
                  </Button>
                }
              />

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Cancel this booking?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Your reservation for {booking.destinationName} will be
                    cancelled. This action can&apos;t be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                {cancelError && (
                  <p className="rounded-sm bg-red-50 px-3 py-2 text-xs leading-relaxed text-red-600">
                    {cancelError}
                  </p>
                )}

                <AlertDialogFooter>
                  <AlertDialogCancel>Keep booking</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => {
                      void handleCancel();
                    }}
                    disabled={cancelling}
                    className="bg-red-600 text-white hover:bg-red-700"
                  >
                    {cancelling ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      <Trash2 />
                    )}
                    {cancelling ? "Cancelling..." : "Cancel booking"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}

          <Button
            render={<Link href={destinationHref} />}
            size="sm"
            className="h-8 gap-1.5 rounded-sm bg-[#1BA7C4] px-4 text-xs font-medium text-white hover:bg-[#1795ae]"
          >
            <Eye className="size-3.5" />
            View
          </Button>
        </div>
      </div>
    </article>
  );
}
