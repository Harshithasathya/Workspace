
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, MapPin, XCircle, Hotel } from "lucide-react";
import api from "@/lib/api";

interface Booking {
  id: string;
  hotelName: string;
  hotelId: string;
  guestName: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: string;
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await api.get("/bookings");
      setBookings(response.data.bookings);
      setError("");
    } catch {
      setError("Unable to load reservations. Please check the backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const cancelBooking = async (id: string) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    try {
      await api.patch(`/bookings/${id}/cancel`);
      fetchBookings();
    } catch {
      setError("Unable to cancel booking. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="mb-8 flex items-center gap-2 font-semibold text-blue-700">
          <ArrowLeft size={18} /> Back to TripSphere
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-blue-700">TRAVEL DASHBOARD</p>
            <h1 className="mt-2 text-3xl font-bold">My Bookings</h1>
            <p className="mt-2 text-slate-500">Manage your hotel reservations.</p>
          </div>
          <Link href="/" className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white">
            Explore Hotels
          </Link>
        </div>

        {loading ? (
          <p className="py-16 text-center text-slate-500">Loading your bookings...</p>
        ) : error ? (
          <p className="rounded-xl bg-red-50 p-5 text-red-700">{error}</p>
        ) : bookings.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
            <Hotel className="mx-auto text-blue-400" size={50} />
            <h2 className="mt-5 text-xl font-bold">No bookings yet</h2>
            <p className="mt-2 text-slate-500">Your reservations will appear here.</p>
            <Link href="/" className="mt-6 inline-block rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white">
              Find Hotels
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {bookings.map((booking) => (
              <article key={booking.id} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">{booking.hotelName}</h2>
                    <p className="mt-2 text-sm text-slate-500">Booking ID: {booking.id}</p>
                  </div>
                  <span className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    booking.status === "Confirmed"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}>
                    {booking.status}
                  </span>
                </div>

                <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-400">GUEST</p>
                    <p className="mt-2 font-medium">{booking.guestName}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400">STAY DATES</p>
                    <p className="mt-2 flex items-center gap-2 font-medium">
                      <CalendarDays size={16} /> {booking.checkIn} – {booking.checkOut}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400">TOTAL PRICE</p>
                    <p className="mt-2 text-xl font-bold text-blue-800">
                      ₹{booking.totalPrice.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                {booking.status === "Confirmed" && (
                  <button onClick={() => cancelBooking(booking.id)}
                    className="mt-5 flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50">
                    <XCircle size={17} /> Cancel Booking
                  </button>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
