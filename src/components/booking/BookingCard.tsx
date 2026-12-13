"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "../ui/button";
import { IDestination } from "@/lib/types/destinations";
import { Input } from "../ui/input";


// const formatDate = (value: string) => {
//     const [year, month, day] = value.split("-");
//     return `${day}/${month}/${year}`;
// }

const BookingCard = ({ destination }: { destination: IDestination }) => {

  const { data: session } = authClient.useSession();
  const user = session?.user;
  const handleBooking = async (e:React.SubmitEvent<HTMLElement>) => {
    e.preventDefault();
    const departureDate = e.target.departureDate.value;
    const data = {
        username: user?.name,
        email: user?.email,
        image: user?.image,
        ...destination,
        departureDate : departureDate,
        bookingDate: new Date(),
    }
    const res = await fetch('http://localhost:8000/booking', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const bookingRes = await res.json();
    console.log(bookingRes)
  }
  return (
    <aside>
      <div className="sticky top-8 rounded-sm border border-zinc-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-zinc-500">Package Price</p>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-4xl font-semibold tracking-tight text-zinc-900">
            ${destination.price}
          </span>

          <span className="text-sm text-zinc-500">/ person</span>
        </div>

        <div className="my-6 border-t border-zinc-200" />

        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-500">Destination</span>
            <span className="font-medium text-zinc-900">
              {destination.destinationName}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-500">Duration</span>
            <span className="font-medium text-zinc-900">
              {destination.duration}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-500">Departure</span>
            <span className="font-medium text-zinc-900">
              {destination.departureDate}
            </span>
          </div>
        </div>

        <div className="my-6 border-t border-zinc-200" />

        <form onSubmit={handleBooking}>
        <Input
          type="date"
          name="departureDate"
          aria-label="Departure date"
          defaultValue={destination.departureDate}
          className="mt-4"
        />

        <Button type="submit" className="h-12 w-full rounded-sm bg-[#1BA7C4] text-white hover:bg-[#1795ae]">
          Book Now
        </Button>
        </form>
        <p className="mt-4 text-center text-xs leading-relaxed text-zinc-500">
          Discover more amazing travel experiences with Wanderlast.
        </p>
      </div>
    </aside>
  );
};

export default BookingCard;
