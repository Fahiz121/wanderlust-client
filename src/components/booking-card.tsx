"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import type { IDestination } from "@/lib/types/destinations";
import { cn } from "@/lib/utils";

const perks = [
  "Free cancellation up to 7 days",
  "Travel insurance included",
  "24/7 customer support",
];

export function BookingCard({
  destination,
  className,
}: {
  destination: IDestination;
  className?: string;
}) {
  const [date, setDate] = useState(
    destination.departureDate?.slice(0, 10) ?? "",
  );
  const [requested, setRequested] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setRequested(true);
  };

  return (
    <aside className={cn("h-fit lg:sticky lg:top-6", className)}>
      <div className="rounded-sm border border-zinc-200 bg-white p-6 shadow-sm">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
          Starting from
        </p>
        <p className="mt-2 flex items-baseline gap-1.5">
          <span className="text-3xl font-semibold text-[#1BA7C4]">
            ${destination.price}
          </span>
          <span className="text-xs text-zinc-500">/ person</span>
        </p>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-2">
          <label
            htmlFor="departure-date"
            className="text-xs font-medium text-zinc-700"
          >
            Departure date
          </label>
          <Input
            id="departure-date"
            name="departureDate"
            type="date"
            required
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="h-10 rounded-sm border-zinc-200 bg-[#f8f9fa] text-sm"
          />
          <Button
            type="submit"
            disabled={requested}
            className="mt-2 h-10 w-full gap-2 bg-[#1BA7C4] text-white hover:bg-[#1795ae]"
          >
            {requested ? <Check className="size-4" /> : null}
            {requested ? "Booking requested" : "Book Now"}
            {requested ? null : <ArrowRight className="size-4" />}
          </Button>
        </form>

        {requested && (
          <p className="mt-3 rounded-sm bg-emerald-50 px-3 py-2 text-xs leading-relaxed text-emerald-700">
            Thanks! Your booking request has been received. We&apos;ll be in
            touch shortly.
          </p>
        )}

        <Separator className="my-5" />

        <ul className="space-y-3">
          {perks.map((perk) => (
            <li
              key={perk}
              className="flex items-start gap-2 text-xs text-zinc-600"
            >
              <Check className="mt-0.5 size-3.5 shrink-0 text-[#1BA7C4]" />
              {perk}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-3 text-center text-[11px] text-zinc-400">
        No payment required today
      </p>
    </aside>
  );
}
