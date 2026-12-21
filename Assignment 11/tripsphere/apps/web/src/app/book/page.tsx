
"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowLeft, CalendarDays, Users, CheckCircle } from "lucide-react";
import api from "@/lib/api";
import Link from "next/link";
import { Suspense } from "react";

interface HotelData {
  id: string;
  name: string;
  location: string;
  price: number;
  roomType: string;
}

function BookingForm() {
  const params = useSearchParams();
  const router = useRouter();
  const hotelId = params.get("hotelId");

  const [hotel, setHotel] = useState<HotelData | null>(null);
  const [guestName, setGuestName] = useState("");
  const [email, setEmail] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!hotelId) return;

    api.get(`/hotels/${hotelId}`)
      .then((res) => setHotel(res.data.hotel))
      .catch(() => setError("Hotel could not be found."));
  }, [hotelId]);

  const submitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await api.post("/bookings", {
        hotelId,
        guestName,
        email,
        checkIn,
        checkOut,
        guests: Number(guests),
      });

      setMessage(`Booking confirmed! Your booking ID is ${response.data.booking.id}`);
      setTimeout(() => router.push("/bookings"), 2000);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || "Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!hotelId) {
    return <p className="p-10 text-center">Please select a hotel first.</p>;
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="mb-8 flex items-center gap-2 font-semibold text-blue-700">
          <ArrowLeft size={18} /> Back to hotels
        </Link>

        <div className="rounded-2xl bg-white p-7 shadow-sm md:p-10">
          <h1 className="text-3xl font-bold">Complete your reservation</h1>
          <p className="mt-2 text-slate-500">Enter your details to book your stay.</p>

          {hotel && (
            <div className="my-7 rounded-xl bg-blue-50 p-5">
              <h2 className="text-xl font-bold">{hotel.name}</h2>
              <p className="mt-1 text-slate-600">{hotel.location} · {hotel.roomType}</p>
              <p className="mt-3 text-2xl font-bold text-blue-800">
                ₹{hotel.price.toLocaleString("en-IN")} <span className="text-sm font-normal">/ night</span>
              </p>
            </div>
          )}

          <form onSubmit={submitBooking} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold">Guest name</label>
              <input required value={guestName} onChange={(e) => setGuestName(e.target.value)}
                className="w-full rounded-xl border p-3 outline-none focus:border-blue-600" placeholder="Enter your full name" />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">Email address</label>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border p-3 outline-none focus:border-blue-600" placeholder="you@example.com" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold"><CalendarDays size={16}/> Check-in</label>
                <input required type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full rounded-xl border p-3" />
              </div>
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold"><CalendarDays size={16}/> Check-out</label>
                <input required type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full rounded-xl border p-3" />
              </div>
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold"><Users size={16}/> Number of guests</label>
              <select value={guests} onChange={(e) => setGuests(e.target.value)}
                className="w-full rounded-xl border p-3">
                {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} Guest(s)</option>)}
              </select>
            </div>

            {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            {message && <p className="flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700"><CheckCircle size={18}/> {message}</p>}

            <button disabled={loading || !hotel} type="submit"
              className="w-full rounded-xl bg-blue-700 p-4 font-bold text-white hover:bg-blue-800 disabled:opacity-50">
              {loading ? "Processing..." : "Confirm Reservation"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default function BookingPage() {
  return <Suspense fallback={<div className="p-10 text-center">Loading booking form...</div>}><BookingForm /></Suspense>;
}
