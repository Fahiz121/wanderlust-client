export type BookingStatus = "confirmed" | "pending" | "cancelled";

export interface IBooking {
  _id: string;
  bookingId?: string;
  destinationId?: string;
  destinationName: string;
  country?: string;
  category?: string;
  price: string;
  duration?: string;
  departureDate: string;
  bookingDate?: string;
  imageUrl?: string;
  description?: string;
  status?: BookingStatus | string;
  username?: string;
  email?: string;
  image?: string;
}
